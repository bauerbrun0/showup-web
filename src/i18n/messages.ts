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

msg({ id: "title_required", message: "Event name is required." });
msg({ id: "title_string", message: "Event name must be text." });
msg({ id: "title_min_3", message: "Event name must be at least 3 characters long." });
msg({ id: "title_max_100", message: "Event name must not exceed 100 characters." });

msg({ id: "description_required", message: "Description is required." });
msg({ id: "description_string", message: "Description must be text." });
msg({ id: "description_min_10", message: "Description must be at least 10 characters long." });
msg({ id: "description_max_5000", message: "Description must not exceed 5000 characters." });

msg({ id: "location_required", message: "Location is required." });
msg({ id: "location_string", message: "Location must be text." });
msg({ id: "location_min_2", message: "Location must be at least 2 characters long." });
msg({ id: "location_max_255", message: "Location must not exceed 255 characters." });

msg({ id: "capacity_required", message: "Capacity is required." });
msg({ id: "capacity_integer", message: "Capacity must be a number." });
msg({ id: "capacity_min_1", message: "Capacity has to be at least 1." });

msg({ id: "start_required", message: "Start is required." });
msg({ id: "start_date", message: "Start must be a date." });

msg({ id: "end_required", message: "End is required." });
msg({ id: "end_date", message: "End must be a date." });
msg({ id: "end_after_or_equal", message: "Event end date must be after the start date." });
