
import { updateApplicationStatus } from "../services/application.service.js";
import { randomUUID } from "node:crypto";
import path from "node:path";

const BUCKET_NAME = "application-documents";
const SIGNED_URL_EXPIRY = 60 * 60;
const ID_PATTERN = /^[1-9]\d*$/;

const hasValidFileSignature = (file) => {
  const buffer = file.buffer;
  if (!buffer || buffer.length < 4) return false;
  const mime = file.mimetype;
  if (mime === "application/pdf") return buffer.subarray(0, 5).toString() === "%PDF-";
  if (mime === "application/msword") return buffer.subarray(0, 8).equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]));
  if (mime === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") return buffer.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
  if (mime === "image/jpeg") return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  if (mime === "image/png") return buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  return false;
};

const sendServerError = (res, message) => {
  return res.status(500).json({
    success: false,
    message,
  });
};

export const createApplication = async (req, res) => {
  try {
    const { startup_id, cover_letter } = req.body;

    if (cover_letter !== undefined && cover_letter !== null && typeof cover_letter !== "string") {
      return res.status(400).json({ success: false, message: "Cover letter must be a string or null" });
    }

    if (!ID_PATTERN.test(String(startup_id ?? ""))) {
      return res.status(400).json({
        success: false,
        message: "Startup ID is required",
      });
    }

    const { data, error } = await req.supabase
      .from("applications")
      .insert({
        startup_id,
        student_id: req.user.id,
        cover_letter,
      })
      .select()
      .single();

    if (error) throw error;

    return res.status(201).json({
      success: true,
      data,
    });
  } catch (error) {
    return sendServerError(res, "Unable to create application");
  }
};

export const getApplications = async (req, res) => {
  try {
    const { data, error } = await req.supabase
      .from("applications")
      .select("*")
      .order("applied_at", { ascending: false });

    if (error) throw error;

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    return sendServerError(res, "Unable to retrieve applications");
  }
};

export const getMyApplications = async (req, res) => {
  try {
    const { data, error } = await req.supabase
      .from("applications")
      .select("*")
      .eq("student_id", req.user.id)
      .order("applied_at", { ascending: false });

    if (error) throw error;

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    return sendServerError(res, "Unable to retrieve your applications");
  }
};

export const getApplicationById = async (req, res) => {
  try {
    if (!ID_PATTERN.test(req.params.id)) return res.status(400).json({ success: false, message: "Invalid application ID" });
    const { data, error } = await req.supabase
      .from("applications")
      .select("*")
      .eq("id", req.params.id)
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    return sendServerError(res, "Unable to retrieve application");
  }
};

export const getApplicationDocuments = async (req, res) => {
  try {
    if (!ID_PATTERN.test(req.params.id)) return res.status(400).json({ success: false, message: "Invalid application ID" });
    const { data, error } = await req.supabase
      .from("application_documents")
      .select("*")
      .eq("application_id", req.params.id)
      .order("uploaded_at", { ascending: false });

    if (error) throw error;

    const documents = await Promise.all(
      data.map(async (document) => {
        const { data: signedData, error: signedError } =
          await req.supabase.storage
            .from(BUCKET_NAME)
            .createSignedUrl(
              document.document_url,
              SIGNED_URL_EXPIRY
            );

        if (signedError) throw signedError;

        return {
          ...document,
          signed_url: signedData.signedUrl,
        };
      })
    );

    return res.status(200).json({
      success: true,
      data: documents,
    });
  } catch (error) {
    return sendServerError(res, "Unable to retrieve application documents");
  }
};

export const uploadApplicationDocument = async (req, res) => {
  let uploadedPath = null;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Document file is required",
      });
    }

    if (!ID_PATTERN.test(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid application ID" });
    }

    if (!hasValidFileSignature(req.file)) {
      return res.status(400).json({ success: false, message: "File content does not match an allowed document type" });
    }

    const safeOriginalName = path.basename(req.file.originalname.replace(/\\/g, "/")).slice(0, 150);
    const extension = path.extname(safeOriginalName).toLowerCase();

    const allowedExtensions = {
      "application/pdf": [".pdf"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
    };

    if (!/^\.[a-z0-9]{1,10}$/.test(extension) || !allowedExtensions[req.file.mimetype]?.includes(extension)) {
      return res.status(400).json({
        success: false,
        message: "Invalid document file extension",
      });
    }

    const fileName = `${randomUUID()}${extension}`;

    uploadedPath = `${req.user.id}/${req.params.id}/${fileName}`;

    const { error: uploadError } = await req.supabase.storage
      .from(BUCKET_NAME)
      .upload(uploadedPath, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false,
      });

    if (uploadError) throw uploadError;

    const { data, error } = await req.supabase
      .from("application_documents")
      .insert({
        application_id: req.params.id,
        document_name: safeOriginalName,
        document_url: uploadedPath,
        document_type: req.file.mimetype,
      })
      .select()
      .single();

    if (error) throw error;

    uploadedPath = null;

    return res.status(201).json({
      success: true,
      message: "Document uploaded successfully",
      data,
    });
  } catch (error) {
    if (uploadedPath) {
      try {
        await req.supabase.storage
          .from(BUCKET_NAME)
          .remove([uploadedPath]);
      } catch (cleanupError) {
        // Preserve the original upload error.
      }
    }

    return sendServerError(res, "Document upload failed");
  }
};

export const getApplicationStatusHistory = async (req, res) => {
  try {
    if (!ID_PATTERN.test(req.params.id)) return res.status(400).json({ success: false, message: "Invalid application ID" });
    const { data, error } = await req.supabase
      .from("application_status_history")
      .select("*")
      .eq("application_id", req.params.id)
      .order("changed_at", { ascending: false });

    if (error) throw error;

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
  console.error("Application history error:", error);
  return sendServerError(res, "Unable to retrieve application history");
}
};

export const changeApplicationStatus = async (req, res) => {
  try {
    const { status, remarks } = req.body;

    if (!ID_PATTERN.test(req.params.id)) return res.status(400).json({ success: false, message: "Invalid application ID" });

    if (!["under_review", "accepted", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be under_review, accepted, or rejected",
      });
    }

    if (
      remarks !== undefined &&
      (typeof remarks !== "string" || remarks.length > 2000)
    ) {
      return res.status(400).json({
        success: false,
        message: "Remarks must be a string of up to 2000 characters",
      });
    }

    const data = await updateApplicationStatus(
      req.supabase,
      req.params.id,
      status,
      remarks
    );

    return res.status(200).json({
      success: true,
      message: "Application status updated successfully",
      data,
    });
  } catch (error) {
    const statusCode = error.statusCode || 400;
    return res.status(statusCode).json({
      success: false,
      message: error.message || "Unable to update application status",
    });
  }
};
