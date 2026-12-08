```mermaid
erDiagram
    ROLES ||--o{ USER_ROLES : assigned
    USERS ||--o{ USER_ROLES : has
    USERS ||--o| STUDENTS : has
    USERS ||--o| MENTORS : has
    USERS ||--o| ADMINS : has

    USERS ||--o{ STARTUPS : creates
    USERS ||--o{ STARTUP_MEMBERS : joins
    STARTUPS ||--o{ STARTUP_MEMBERS : includes

    STUDENTS ||--o{ APPLICATIONS : submits
    STARTUPS ||--o{ APPLICATIONS : receives

    APPLICATIONS ||--o{ APPLICATION_DOCUMENTS : contains
    APPLICATIONS ||--o{ APPLICATION_STATUS_HISTORY : tracks

    MENTORS ||--o{ MENTOR_ASSIGNMENTS : receives
    STARTUPS ||--o{ MENTOR_ASSIGNMENTS : has

    APPLICATIONS ||--o{ EVALUATIONS : receives
    USERS ||--o{ EVALUATIONS : evaluates

    EVALUATIONS ||--o{ EVALUATION_SCORES : contains
    EVALUATION_CRITERIA ||--o{ EVALUATION_SCORES : defines

    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ APPLICATION_STATUS_HISTORY : changes
    USERS ||--o{ MENTOR_ASSIGNMENTS : assigns

    ROLES {
        bigint id PK
        varchar role_name
    }

    USERS {
        uuid id PK
        varchar full_name
        varchar phone
    }

    USER_ROLES {
        bigint id PK
        uuid user_id FK
        bigint role_id FK
    }

    STUDENTS {
        uuid user_id PK, FK
        varchar institution_name
        varchar course
    }

    STARTUPS {
        bigint id PK
        varchar startup_name
        uuid created_by FK
    }

    MENTORS {
        uuid user_id PK, FK
        varchar designation
        varchar organization
    }

    ADMINS {
        uuid user_id PK, FK
        varchar admin_level
    }

    APPLICATIONS {
        bigint id PK
        uuid student_id FK
        bigint startup_id FK
        varchar application_status
    }

    APPLICATION_DOCUMENTS {
        bigint id PK
        bigint application_id FK
        text document_url
    }

    APPLICATION_STATUS_HISTORY {
        bigint id PK
        bigint application_id FK
        uuid changed_by FK
    }

    MENTOR_ASSIGNMENTS {
        bigint id PK
        uuid mentor_id FK
        bigint startup_id FK
        uuid assigned_by FK
    }

    EVALUATIONS {
        bigint id PK
        bigint application_id FK
        uuid evaluated_by FK
    }

    EVALUATION_CRITERIA {
        bigint id PK
        varchar criterion_name
    }

    EVALUATION_SCORES {
        bigint id PK
        bigint evaluation_id FK
        bigint criterion_id FK
    }

    NOTIFICATIONS {
        bigint id PK
        uuid user_id FK
        varchar title
    }

    STARTUP_MEMBERS {
        bigint id PK
        bigint startup_id FK
        uuid user_id FK
    }
```