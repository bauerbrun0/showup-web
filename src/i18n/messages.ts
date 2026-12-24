import { msg } from "@lingui/core/macro";

msg({ id: "email_required", message: "Email is required." });
msg({ id: "email_invalid", message: "Email must be a valid email address." });
msg({ id: "email_max_255", message: "Email address must not exceed 255 characters." });
msg({ id: "email_unique", message: "An account with this email address already exists." });

msg({ id: "first_name_required", message: "First name is required." });
msg({ id: "first_name_string", message: "First name must be text." });
msg({ id: "first_name_min_1", message: "First name cannot be empty." });
msg({ id: "first_name_max_100", message: "First name must not exceed 100 characters." });

msg({ id: "last_name_required", message: "Last name is required." });
msg({ id: "last_name_string", message: "Last name must be text." });
msg({ id: "last_name_min_1", message: "Last name cannot be empty." });
msg({ id: "last_name_max_100", message: "Last name must not exceed 100 characters." });

msg({ id: "password_required", message: "Password is required." });
msg({ id: "password_string", message: "Password must be text." });
msg({ id: "password_min_12", message: "Password must be at least 12 characters long." });
msg({ id: "password_max_128", message: "Password must not exceed 128 characters." });
msg({ id: "password_confirmed", message: "The password confirmation does not match." });
