May 19, 2026

As CSV:
-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.anonymized_progress_trends (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  anonymized_classroom_id text NOT NULL,
  week_date date NOT NULL,
  avg_completion_rate integer,
  avg_wpm_improvement numeric,
  total_stories_read integer,
  total_assignments_completed integer,
  generated_at timestamp with time zone DEFAULT now(),
  privacy_compliant boolean DEFAULT true,
  CONSTRAINT anonymized_progress_trends_pkey PRIMARY KEY (id)
);
CREATE TABLE public.anonymized_user_activity (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  anonymized_user_id text NOT NULL,
  event_type text NOT NULL,
  event_metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamp with time zone DEFAULT now(),
  privacy_compliant boolean DEFAULT true,
  ferpa_coppa_compliant boolean DEFAULT true,
  pii_sanitized boolean DEFAULT true,
  original_event_hash text,
  CONSTRAINT anonymized_user_activity_pkey PRIMARY KEY (id)
);
CREATE TABLE public.assignment_completions (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  assignment_id uuid NOT NULL,
  student_id uuid NOT NULL,
  started_at timestamp with time zone,
  completed_at timestamp with time zone,
  score numeric,
  max_score numeric,
  time_spent_minutes integer,
  tutor_interactions integer DEFAULT 0,
  vocabulary_mastered jsonb DEFAULT '[]'::jsonb,
  questions_answered jsonb DEFAULT '[]'::jsonb,
  completion_status character varying DEFAULT 'not_started'::character varying CHECK (completion_status::text = ANY (ARRAY['not_started'::character varying, 'in_progress'::character varying, 'completed'::character varying, 'graded'::character varying, 'reviewed'::character varying]::text[])),
  teacher_feedback text,
  auto_graded boolean DEFAULT false,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT assignment_completions_pkey PRIMARY KEY (id),
  CONSTRAINT assignment_completions_assignment_id_fkey FOREIGN KEY (assignment_id) REFERENCES public.assignments(id),
  CONSTRAINT assignment_completions_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.profiles(id)
);
CREATE TABLE public.assignments (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  teacher_id uuid,
  student_id uuid,
  story_id text NOT NULL,
  story_title text,
  grade_level text,
  due_date date,
  status text DEFAULT 'assigned'::text CHECK (status = ANY (ARRAY['assigned'::text, 'in_progress'::text, 'completed'::text, 'overdue'::text])),
  instructions text,
  assigned_at timestamp without time zone DEFAULT now(),
  completed_at timestamp without time zone,
  created_at timestamp without time zone DEFAULT now(),
  updated_at timestamp without time zone DEFAULT now(),
  assignment_type character varying DEFAULT 'individual'::character varying CHECK (assignment_type::text = ANY (ARRAY['individual'::character varying, 'class'::character varying, 'group'::character varying]::text[])),
  class_id uuid,
  auto_grade boolean DEFAULT false,
  completion_reward_id uuid,
  assignment_metadata jsonb DEFAULT '{}'::jsonb,
  CONSTRAINT assignments_pkey PRIMARY KEY (id),
  CONSTRAINT assignments_teacher_id_fkey FOREIGN KEY (teacher_id) REFERENCES auth.users(id),
  CONSTRAINT assignments_student_id_fkey FOREIGN KEY (student_id) REFERENCES auth.users(id),
  CONSTRAINT assignments_completion_reward_id_fkey FOREIGN KEY (completion_reward_id) REFERENCES public.class_rewards(id)
);
CREATE TABLE public.class_enrollments (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  class_id uuid,
  student_id uuid,
  joined_at timestamp with time zone DEFAULT now(),
  CONSTRAINT class_enrollments_pkey PRIMARY KEY (id),
  CONSTRAINT class_enrollments_class_id_fkey FOREIGN KEY (class_id) REFERENCES public.classrooms(id),
  CONSTRAINT class_enrollments_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.profiles(id)
);
CREATE TABLE public.class_rewards (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  teacher_id uuid NOT NULL,
  name character varying NOT NULL,
  description text,
  reward_type character varying NOT NULL CHECK (reward_type::text = ANY (ARRAY['sticker'::character varying, 'badge'::character varying, 'certificate'::character varying, 'xp_bonus'::character varying, 'milestone'::character varying]::text[])),
  reward_value integer DEFAULT 0,
  icon_url text,
  color character varying,
  criteria jsonb DEFAULT '{}'::jsonb,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT class_rewards_pkey PRIMARY KEY (id),
  CONSTRAINT class_rewards_teacher_id_fkey FOREIGN KEY (teacher_id) REFERENCES public.profiles(id)
);
CREATE TABLE public.classrooms (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  teacher_id uuid,
  name text NOT NULL,
  grade text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT classrooms_pkey PRIMARY KEY (id),
  CONSTRAINT classrooms_teacher_id_fkey FOREIGN KEY (teacher_id) REFERENCES public.profiles(id)
);
CREATE TABLE public.comprehension_scores (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL,
  assignment_id uuid,
  teacher_id uuid,
  score numeric NOT NULL,
  max_score numeric NOT NULL DEFAULT 100,
  percent_score numeric,
  recorded_at timestamp with time zone DEFAULT now(),
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT comprehension_scores_pkey PRIMARY KEY (id),
  CONSTRAINT comprehension_scores_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.profiles(id),
  CONSTRAINT comprehension_scores_assignment_id_fkey FOREIGN KEY (assignment_id) REFERENCES public.assignments(id),
  CONSTRAINT comprehension_scores_teacher_id_fkey FOREIGN KEY (teacher_id) REFERENCES public.profiles(id)
);
CREATE TABLE public.experiment_results (
  id bigint NOT NULL DEFAULT nextval('experiment_results_id_seq'::regclass),
  user_id uuid,
  experiment_id text NOT NULL,
  variant text NOT NULL,
  event_type text NOT NULL,
  event_data jsonb DEFAULT '{}'::jsonb,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT experiment_results_pkey PRIMARY KEY (id),
  CONSTRAINT experiment_results_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
CREATE TABLE public.generated_stories (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  teacher_id uuid NOT NULL,
  title character varying NOT NULL,
  content text NOT NULL,
  grade_level character varying NOT NULL,
  story_type character varying NOT NULL,
  questions jsonb DEFAULT '[]'::jsonb,
  answers jsonb DEFAULT '[]'::jsonb,
  vocabulary jsonb DEFAULT '[]'::jsonb,
  generation_prompt text,
  generation_metadata jsonb DEFAULT '{}'::jsonb,
  lexile_score integer,
  word_count integer,
  status character varying DEFAULT 'draft'::character varying CHECK (status::text = ANY (ARRAY['draft'::character varying, 'approved'::character varying, 'assigned'::character varying, 'archived'::character varying]::text[])),
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT generated_stories_pkey PRIMARY KEY (id),
  CONSTRAINT generated_stories_teacher_id_fkey FOREIGN KEY (teacher_id) REFERENCES public.profiles(id)
);
CREATE TABLE public.limits (
  plan_type text NOT NULL CHECK (plan_type = ANY (ARRAY['standard'::text, 'premium'::text, 'parent_basic'::text, 'parent_premium'::text])),
  weekly_story_cap integer NOT NULL,
  monthly_saved_stories_cap integer NOT NULL DEFAULT 5,
  features jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT limits_pkey PRIMARY KEY (plan_type)
);
CREATE TABLE public.notifications (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  user_id uuid,
  type text NOT NULL CHECK (type = ANY (ARRAY['assignment'::text, 'completion'::text, 'progress'::text, 'reminder'::text, 'achievement'::text])),
  title text NOT NULL,
  message text NOT NULL,
  data jsonb,
  is_read boolean DEFAULT false,
  created_at timestamp without time zone DEFAULT now(),
  CONSTRAINT notifications_pkey PRIMARY KEY (id),
  CONSTRAINT notifications_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
CREATE TABLE public.parent_child_relationships (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  parent_id uuid,
  child_id uuid,
  relationship_type text DEFAULT 'parent'::text CHECK (relationship_type = ANY (ARRAY['parent'::text, 'guardian'::text, 'caregiver'::text])),
  verified boolean DEFAULT false,
  created_at timestamp without time zone DEFAULT now(),
  CONSTRAINT parent_child_relationships_pkey PRIMARY KEY (id),
  CONSTRAINT parent_child_relationships_parent_id_fkey FOREIGN KEY (parent_id) REFERENCES auth.users(id),
  CONSTRAINT parent_child_relationships_child_id_fkey FOREIGN KEY (child_id) REFERENCES auth.users(id)
);
CREATE TABLE public.parent_links (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  parent_id uuid,
  student_id uuid,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT parent_links_pkey PRIMARY KEY (id),
  CONSTRAINT parent_links_parent_id_fkey FOREIGN KEY (parent_id) REFERENCES public.profiles(id),
  CONSTRAINT parent_links_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.profiles(id)
);
CREATE TABLE public.parental_consent (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  student_profile_id uuid,
  parent_profile_id uuid,
  consent_given boolean NOT NULL DEFAULT false,
  consent_type text NOT NULL,
  consent_date timestamp with time zone,
  consent_withdrawn_date timestamp with time zone,
  student_age_at_consent integer,
  requires_parental_consent boolean DEFAULT false,
  consent_method text,
  ip_address_hash text,
  user_agent_type text,
  consent_document_version text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT parental_consent_pkey PRIMARY KEY (id),
  CONSTRAINT parental_consent_student_profile_id_fkey FOREIGN KEY (student_profile_id) REFERENCES public.profiles(id),
  CONSTRAINT parental_consent_parent_profile_id_fkey FOREIGN KEY (parent_profile_id) REFERENCES public.profiles(id)
);
CREATE TABLE public.privacy_audit_log (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  event_type text NOT NULL,
  details jsonb DEFAULT '{}'::jsonb,
  user_type text,
  anonymized_user_id text,
  compliance_status text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT privacy_audit_log_pkey PRIMARY KEY (id)
);
CREATE TABLE public.privacy_compliant_analytics (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  anonymized_classroom_id text NOT NULL,
  anonymized_teacher_id text NOT NULL,
  student_count integer NOT NULL,
  average_reading_level numeric,
  average_wpm_range text,
  completion_rate integer,
  age_distribution jsonb DEFAULT '{}'::jsonb,
  activity_summary jsonb DEFAULT '{}'::jsonb,
  generated_at timestamp with time zone DEFAULT now(),
  privacy_compliant boolean DEFAULT true,
  ferpa_compliant boolean DEFAULT true,
  coppa_compliant boolean DEFAULT true,
  pii_removed boolean DEFAULT true,
  CONSTRAINT privacy_compliant_analytics_pkey PRIMARY KEY (id)
);
CREATE TABLE public.profiles (
  id uuid NOT NULL,
  email text NOT NULL UNIQUE,
  role text DEFAULT 'student'::text CHECK (role = ANY (ARRAY['student'::text, 'teacher'::text, 'parent'::text, 'admin'::text])),
  full_name text,
  avatar_url text,
  grade_level text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  plan_type text NOT NULL DEFAULT 'standard'::text CHECK (plan_type = ANY (ARRAY['standard'::text, 'premium'::text, 'parent_basic'::text, 'parent_premium'::text])),
  read_settings jsonb NOT NULL DEFAULT '{}'::jsonb,
  school_id uuid,
  class_code text,
  default_grade character varying,
  teaching_subject character varying,
  school_name character varying,
  plan_tier text NOT NULL DEFAULT 'standard'::text,
  subscription_status text NOT NULL DEFAULT 'inactive'::text,
  stripe_customer_id text,
  stripe_subscription_id text,
  CONSTRAINT profiles_pkey PRIMARY KEY (id),
  CONSTRAINT profiles_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id)
);
CREATE TABLE public.story_attempts (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  user_id uuid,
  story_id text NOT NULL,
  story_title text,
  story_type text,
  grade_level text,
  word_count integer,
  question_count integer NOT NULL DEFAULT 0,
  correct_count integer NOT NULL DEFAULT 0,
  incorrect_count integer NOT NULL DEFAULT 0,
  completion_time interval,
  reading_start_time timestamp without time zone,
  reading_end_time timestamp without time zone,
  wpm_score integer,
  wpm_time_seconds integer,
  tutor_interactions_count integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT story_attempts_pkey PRIMARY KEY (id),
  CONSTRAINT story_attempts_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
CREATE TABLE public.student_accounts (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL,
  teacher_id uuid NOT NULL,
  username character varying NOT NULL UNIQUE,
  temporary_password character varying,
  password_changed boolean DEFAULT false,
  account_status character varying DEFAULT 'active'::character varying CHECK (account_status::text = ANY (ARRAY['active'::character varying, 'suspended'::character varying, 'archived'::character varying]::text[])),
  generated_at timestamp with time zone DEFAULT now(),
  last_login timestamp with time zone,
  login_count integer DEFAULT 0,
  CONSTRAINT student_accounts_pkey PRIMARY KEY (id),
  CONSTRAINT student_accounts_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.profiles(id),
  CONSTRAINT student_accounts_teacher_id_fkey FOREIGN KEY (teacher_id) REFERENCES public.profiles(id)
);
CREATE TABLE public.student_badge_display (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL,
  badge_id uuid NOT NULL,
  display_order integer DEFAULT 0,
  is_featured boolean DEFAULT false,
  display_settings jsonb DEFAULT '{}'::jsonb,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT student_badge_display_pkey PRIMARY KEY (id),
  CONSTRAINT student_badge_display_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.profiles(id),
  CONSTRAINT student_badge_display_badge_id_fkey FOREIGN KEY (badge_id) REFERENCES public.student_rewards(id)
);
CREATE TABLE public.student_milestones (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL,
  milestone_type character varying NOT NULL,
  milestone_name character varying NOT NULL,
  milestone_description text,
  criteria jsonb DEFAULT '{}'::jsonb,
  progress_current integer DEFAULT 0,
  progress_target integer NOT NULL,
  achieved boolean DEFAULT false,
  achieved_at timestamp with time zone,
  reward_given boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT student_milestones_pkey PRIMARY KEY (id),
  CONSTRAINT student_milestones_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.profiles(id)
);
CREATE TABLE public.student_notifications (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL,
  sender_id uuid,
  title character varying NOT NULL,
  message text NOT NULL,
  notification_type character varying NOT NULL DEFAULT 'assignment'::character varying CHECK (notification_type::text = ANY (ARRAY['assignment'::character varying, 'reward'::character varying, 'achievement'::character varying, 'reminder'::character varying, 'message'::character varying, 'system'::character varying]::text[])),
  priority character varying DEFAULT 'normal'::character varying CHECK (priority::text = ANY (ARRAY['low'::character varying, 'normal'::character varying, 'high'::character varying, 'urgent'::character varying]::text[])),
  is_read boolean DEFAULT false,
  read_at timestamp with time zone,
  action_required boolean DEFAULT false,
  action_url text,
  metadata jsonb DEFAULT '{}'::jsonb,
  expires_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT student_notifications_pkey PRIMARY KEY (id),
  CONSTRAINT student_notifications_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.profiles(id),
  CONSTRAINT student_notifications_sender_id_fkey FOREIGN KEY (sender_id) REFERENCES public.profiles(id)
);
CREATE TABLE public.student_preferences (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL UNIQUE,
  reading_speed_preference character varying DEFAULT 'normal'::character varying CHECK (reading_speed_preference::text = ANY (ARRAY['slow'::character varying, 'normal'::character varying, 'fast'::character varying]::text[])),
  tutor_assistance_level character varying DEFAULT 'medium'::character varying CHECK (tutor_assistance_level::text = ANY (ARRAY['minimal'::character varying, 'medium'::character varying, 'high'::character varying]::text[])),
  font_size integer DEFAULT 16 CHECK (font_size >= 12 AND font_size <= 24),
  theme character varying DEFAULT 'light'::character varying CHECK (theme::text = ANY (ARRAY['light'::character varying, 'dark'::character varying, 'high_contrast'::character varying]::text[])),
  audio_enabled boolean DEFAULT true,
  notifications_enabled boolean DEFAULT true,
  gamification_enabled boolean DEFAULT true,
  preferred_story_types jsonb DEFAULT '[]'::jsonb,
  accessibility_options jsonb DEFAULT '{}'::jsonb,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT student_preferences_pkey PRIMARY KEY (id),
  CONSTRAINT student_preferences_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.profiles(id)
);
CREATE TABLE public.student_progress (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL,
  assignment_id uuid NOT NULL,
  completed boolean DEFAULT false,
  score numeric,
  max_score numeric DEFAULT 100,
  wpm numeric,
  attempts integer DEFAULT 0,
  time_spent_minutes integer DEFAULT 0,
  tutor_feedback jsonb DEFAULT '{}'::jsonb,
  submitted_at timestamp with time zone,
  started_at timestamp with time zone DEFAULT now(),
  last_activity timestamp with time zone DEFAULT now(),
  answers jsonb DEFAULT '[]'::jsonb,
  vocabulary_learned jsonb DEFAULT '[]'::jsonb,
  reading_session_data jsonb DEFAULT '{}'::jsonb,
  completion_status character varying DEFAULT 'not_started'::character varying CHECK (completion_status::text = ANY (ARRAY['not_started'::character varying, 'in_progress'::character varying, 'completed'::character varying, 'submitted'::character varying, 'graded'::character varying]::text[])),
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  rubric_band integer,
  rubric_label text,
  rubric_descriptor text,
  rubric_fraction numeric,
  rubric_histogram jsonb DEFAULT '{}'::jsonb,
  grading_breakdown jsonb DEFAULT '[]'::jsonb,
  rubric_recorded_at timestamp with time zone,
  attempt_history jsonb DEFAULT '[]'::jsonb,
  CONSTRAINT student_progress_pkey PRIMARY KEY (id),
  CONSTRAINT student_progress_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.profiles(id),
  CONSTRAINT student_progress_assignment_id_fkey FOREIGN KEY (assignment_id) REFERENCES public.assignments(id)
);
CREATE TABLE public.student_rewards (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL,
  teacher_id uuid NOT NULL,
  class_reward_id uuid,
  reward_type character varying NOT NULL,
  reward_name character varying NOT NULL,
  reward_description text,
  reward_value integer DEFAULT 0,
  earned_for character varying,
  earned_at timestamp with time zone DEFAULT now(),
  is_acknowledged boolean DEFAULT false,
  acknowledged_at timestamp with time zone,
  metadata jsonb DEFAULT '{}'::jsonb,
  CONSTRAINT student_rewards_pkey PRIMARY KEY (id),
  CONSTRAINT student_rewards_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.profiles(id),
  CONSTRAINT student_rewards_teacher_id_fkey FOREIGN KEY (teacher_id) REFERENCES public.profiles(id),
  CONSTRAINT student_rewards_class_reward_id_fkey FOREIGN KEY (class_reward_id) REFERENCES public.class_rewards(id)
);
CREATE TABLE public.student_sessions (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL,
  assignment_id uuid,
  session_type character varying NOT NULL DEFAULT 'reading'::character varying CHECK (session_type::text = ANY (ARRAY['reading'::character varying, 'wpm_test'::character varying, 'questions'::character varying, 'tutor_help'::character varying, 'review'::character varying]::text[])),
  started_at timestamp with time zone DEFAULT now(),
  ended_at timestamp with time zone,
  duration_seconds integer,
  interaction_count integer DEFAULT 0,
  session_data jsonb DEFAULT '{}'::jsonb,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT student_sessions_pkey PRIMARY KEY (id),
  CONSTRAINT student_sessions_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.profiles(id),
  CONSTRAINT student_sessions_assignment_id_fkey FOREIGN KEY (assignment_id) REFERENCES public.assignments(id)
);
CREATE TABLE public.subscriptions (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL,
  stripe_customer_id text,
  stripe_subscription_id text UNIQUE,
  plan_tier text NOT NULL DEFAULT 'standard'::text,
  status text NOT NULL DEFAULT 'pending'::text,
  period_start timestamp with time zone,
  period_end timestamp with time zone,
  billing_metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT subscriptions_pkey PRIMARY KEY (id),
  CONSTRAINT subscriptions_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
CREATE TABLE public.teacher_student_relationships (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  teacher_id uuid,
  student_id uuid,
  class_name text,
  academic_year text DEFAULT '2025-2026'::text,
  active boolean DEFAULT true,
  created_at timestamp without time zone DEFAULT now(),
  CONSTRAINT teacher_student_relationships_pkey PRIMARY KEY (id),
  CONSTRAINT teacher_student_relationships_teacher_id_fkey FOREIGN KEY (teacher_id) REFERENCES auth.users(id),
  CONSTRAINT teacher_student_relationships_student_id_fkey FOREIGN KEY (student_id) REFERENCES auth.users(id)
);
CREATE TABLE public.tutor_interactions (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  user_id uuid,
  story_id text NOT NULL,
  question_id text,
  attempt integer NOT NULL DEFAULT 1,
  user_answer text,
  correct_answer text,
  result text NOT NULL,
  feedback text,
  interaction_type text NOT NULL DEFAULT 'answer_check'::text,
  question_text text,
  story_context text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT tutor_interactions_pkey PRIMARY KEY (id),
  CONSTRAINT tutor_interactions_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
CREATE TABLE public.usage_counters (
  user_id uuid NOT NULL,
  story_count_week integer NOT NULL DEFAULT 0,
  week_start_date date NOT NULL DEFAULT (date_trunc('week'::text, now()))::date,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT usage_counters_pkey PRIMARY KEY (user_id, week_start_date),
  CONSTRAINT usage_counters_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
CREATE TABLE public.user_activity (
  id bigint NOT NULL DEFAULT nextval('user_activity_id_seq'::regclass),
  user_id uuid,
  event_type text NOT NULL,
  event_metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamp with time zone DEFAULT now(),
  privacy_compliant boolean DEFAULT false,
  ferpa_coppa_compliant boolean DEFAULT false,
  pii_removed boolean DEFAULT false,
  CONSTRAINT user_activity_pkey PRIMARY KEY (id),
  CONSTRAINT user_activity_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
CREATE TABLE public.wpm_results (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  user_id uuid,
  date timestamp with time zone DEFAULT now(),
  grade text,
  story_type text,
  start_time bigint,
  end_time bigint,
  wpm_time_seconds integer,
  word_count integer,
  wpm integer,
  CONSTRAINT wpm_results_pkey PRIMARY KEY (id),
  CONSTRAINT wpm_results_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
CREATE TABLE public.xp_log (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL,
  assignment_id uuid,
  teacher_id uuid,
  xp_value integer NOT NULL,
  source text DEFAULT 'assignment_completion'::text,
  metadata jsonb DEFAULT '{}'::jsonb,
  recorded_at timestamp with time zone DEFAULT now(),
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT xp_log_pkey PRIMARY KEY (id),
  CONSTRAINT xp_log_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.profiles(id),
  CONSTRAINT xp_log_assignment_id_fkey FOREIGN KEY (assignment_id) REFERENCES public.assignments(id),
  CONSTRAINT xp_log_teacher_id_fkey FOREIGN KEY (teacher_id) REFERENCES public.profiles(id)
);

as markdown:
## Table `anonymized_progress_trends`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `anonymized_classroom_id` | `text` |  |
| `week_date` | `date` |  |
| `avg_completion_rate` | `int4` |  Nullable |
| `avg_wpm_improvement` | `numeric` |  Nullable |
| `total_stories_read` | `int4` |  Nullable |
| `total_assignments_completed` | `int4` |  Nullable |
| `generated_at` | `timestamptz` |  Nullable |
| `privacy_compliant` | `bool` |  Nullable |

## Table `anonymized_user_activity`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `anonymized_user_id` | `text` |  |
| `event_type` | `text` |  |
| `event_metadata` | `jsonb` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |
| `privacy_compliant` | `bool` |  Nullable |
| `ferpa_coppa_compliant` | `bool` |  Nullable |
| `pii_sanitized` | `bool` |  Nullable |
| `original_event_hash` | `text` |  Nullable |

## Table `assignment_completions`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `assignment_id` | `uuid` |  |
| `student_id` | `uuid` |  |
| `started_at` | `timestamptz` |  Nullable |
| `completed_at` | `timestamptz` |  Nullable |
| `score` | `numeric` |  Nullable |
| `max_score` | `numeric` |  Nullable |
| `time_spent_minutes` | `int4` |  Nullable |
| `tutor_interactions` | `int4` |  Nullable |
| `vocabulary_mastered` | `jsonb` |  Nullable |
| `questions_answered` | `jsonb` |  Nullable |
| `completion_status` | `varchar` |  Nullable |
| `teacher_feedback` | `text` |  Nullable |
| `auto_graded` | `bool` |  Nullable |
| `metadata` | `jsonb` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |
| `updated_at` | `timestamptz` |  Nullable |

## Table `assignments`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `teacher_id` | `uuid` |  Nullable |
| `student_id` | `uuid` |  Nullable |
| `story_id` | `text` |  |
| `story_title` | `text` |  Nullable |
| `grade_level` | `text` |  Nullable |
| `due_date` | `date` |  Nullable |
| `status` | `text` |  Nullable |
| `instructions` | `text` |  Nullable |
| `assigned_at` | `timestamp` |  Nullable |
| `completed_at` | `timestamp` |  Nullable |
| `created_at` | `timestamp` |  Nullable |
| `updated_at` | `timestamp` |  Nullable |
| `assignment_type` | `varchar` |  Nullable |
| `class_id` | `uuid` |  Nullable |
| `auto_grade` | `bool` |  Nullable |
| `completion_reward_id` | `uuid` |  Nullable |
| `assignment_metadata` | `jsonb` |  Nullable |

## Table `class_enrollments`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `class_id` | `uuid` |  Nullable |
| `student_id` | `uuid` |  Nullable |
| `joined_at` | `timestamptz` |  Nullable |

## Table `class_rewards`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `teacher_id` | `uuid` |  |
| `name` | `varchar` |  |
| `description` | `text` |  Nullable |
| `reward_type` | `varchar` |  |
| `reward_value` | `int4` |  Nullable |
| `icon_url` | `text` |  Nullable |
| `color` | `varchar` |  Nullable |
| `criteria` | `jsonb` |  Nullable |
| `is_active` | `bool` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |
| `updated_at` | `timestamptz` |  Nullable |

## Table `classrooms`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `teacher_id` | `uuid` |  Nullable |
| `name` | `text` |  |
| `grade` | `text` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |
| `updated_at` | `timestamptz` |  Nullable |

## Table `comprehension_scores`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `student_id` | `uuid` |  |
| `assignment_id` | `uuid` |  Nullable |
| `teacher_id` | `uuid` |  Nullable |
| `score` | `numeric` |  |
| `max_score` | `numeric` |  |
| `percent_score` | `numeric` |  Nullable |
| `recorded_at` | `timestamptz` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |
| `updated_at` | `timestamptz` |  Nullable |

## Table `experiment_results`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `int8` | Primary |
| `user_id` | `uuid` |  Nullable |
| `experiment_id` | `text` |  |
| `variant` | `text` |  |
| `event_type` | `text` |  |
| `event_data` | `jsonb` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |

## Table `generated_stories`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `teacher_id` | `uuid` |  |
| `title` | `varchar` |  |
| `content` | `text` |  |
| `grade_level` | `varchar` |  |
| `story_type` | `varchar` |  |
| `questions` | `jsonb` |  Nullable |
| `answers` | `jsonb` |  Nullable |
| `vocabulary` | `jsonb` |  Nullable |
| `generation_prompt` | `text` |  Nullable |
| `generation_metadata` | `jsonb` |  Nullable |
| `lexile_score` | `int4` |  Nullable |
| `word_count` | `int4` |  Nullable |
| `status` | `varchar` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |
| `updated_at` | `timestamptz` |  Nullable |

## Table `limits`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `plan_type` | `text` | Primary |
| `weekly_story_cap` | `int4` |  |
| `monthly_saved_stories_cap` | `int4` |  |
| `features` | `jsonb` |  |
| `created_at` | `timestamptz` |  Nullable |
| `updated_at` | `timestamptz` |  Nullable |

## Table `notifications`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `user_id` | `uuid` |  Nullable |
| `type` | `text` |  |
| `title` | `text` |  |
| `message` | `text` |  |
| `data` | `jsonb` |  Nullable |
| `is_read` | `bool` |  Nullable |
| `created_at` | `timestamp` |  Nullable |

## Table `parent_child_relationships`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `parent_id` | `uuid` |  Nullable |
| `child_id` | `uuid` |  Nullable |
| `relationship_type` | `text` |  Nullable |
| `verified` | `bool` |  Nullable |
| `created_at` | `timestamp` |  Nullable |

## Table `parent_links`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `parent_id` | `uuid` |  Nullable |
| `student_id` | `uuid` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |

## Table `parental_consent`

COPPA compliant parental consent tracking for students under 13

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `student_profile_id` | `uuid` |  Nullable |
| `parent_profile_id` | `uuid` |  Nullable |
| `consent_given` | `bool` |  |
| `consent_type` | `text` |  |
| `consent_date` | `timestamptz` |  Nullable |
| `consent_withdrawn_date` | `timestamptz` |  Nullable |
| `student_age_at_consent` | `int4` |  Nullable |
| `requires_parental_consent` | `bool` |  Nullable |
| `consent_method` | `text` |  Nullable |
| `ip_address_hash` | `text` |  Nullable |
| `user_agent_type` | `text` |  Nullable |
| `consent_document_version` | `text` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |
| `updated_at` | `timestamptz` |  Nullable |

## Table `privacy_audit_log`

Privacy compliance audit trail for FERPA/COPPA monitoring

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `event_type` | `text` |  |
| `details` | `jsonb` |  Nullable |
| `user_type` | `text` |  Nullable |
| `anonymized_user_id` | `text` |  Nullable |
| `compliance_status` | `text` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |

## Table `privacy_compliant_analytics`

FERPA/COPPA compliant classroom analytics with anonymized identifiers and aggregated data only

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `anonymized_classroom_id` | `text` |  |
| `anonymized_teacher_id` | `text` |  |
| `student_count` | `int4` |  |
| `average_reading_level` | `numeric` |  Nullable |
| `average_wpm_range` | `text` |  Nullable |
| `completion_rate` | `int4` |  Nullable |
| `age_distribution` | `jsonb` |  Nullable |
| `activity_summary` | `jsonb` |  Nullable |
| `generated_at` | `timestamptz` |  Nullable |
| `privacy_compliant` | `bool` |  Nullable |
| `ferpa_compliant` | `bool` |  Nullable |
| `coppa_compliant` | `bool` |  Nullable |
| `pii_removed` | `bool` |  Nullable |

## Table `profiles`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `email` | `text` |  Unique |
| `role` | `text` |  Nullable |
| `full_name` | `text` |  Nullable |
| `avatar_url` | `text` |  Nullable |
| `grade_level` | `text` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |
| `updated_at` | `timestamptz` |  Nullable |
| `plan_type` | `text` |  |
| `read_settings` | `jsonb` |  |
| `school_id` | `uuid` |  Nullable |
| `class_code` | `text` |  Nullable |
| `default_grade` | `varchar` |  Nullable |
| `teaching_subject` | `varchar` |  Nullable |
| `school_name` | `varchar` |  Nullable |
| `plan_tier` | `text` |  |
| `subscription_status` | `text` |  |
| `stripe_customer_id` | `text` |  Nullable |
| `stripe_subscription_id` | `text` |  Nullable |

## Table `story_attempts`

Unified tracking of story reading sessions with comprehension, speed, and engagement metrics

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `user_id` | `uuid` |  Nullable |
| `story_id` | `text` |  |
| `story_title` | `text` |  Nullable |
| `story_type` | `text` |  Nullable |
| `grade_level` | `text` |  Nullable |
| `word_count` | `int4` |  Nullable |
| `question_count` | `int4` |  |
| `correct_count` | `int4` |  |
| `incorrect_count` | `int4` |  |
| `completion_time` | `interval` |  Nullable |
| `reading_start_time` | `timestamp` |  Nullable |
| `reading_end_time` | `timestamp` |  Nullable |
| `wpm_score` | `int4` |  Nullable |
| `wpm_time_seconds` | `int4` |  Nullable |
| `tutor_interactions_count` | `int4` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |
| `updated_at` | `timestamptz` |  Nullable |

## Table `student_accounts`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `student_id` | `uuid` |  |
| `teacher_id` | `uuid` |  |
| `username` | `varchar` |  Unique |
| `temporary_password` | `varchar` |  Nullable |
| `password_changed` | `bool` |  Nullable |
| `account_status` | `varchar` |  Nullable |
| `generated_at` | `timestamptz` |  Nullable |
| `last_login` | `timestamptz` |  Nullable |
| `login_count` | `int4` |  Nullable |

## Table `student_badge_display`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `student_id` | `uuid` |  |
| `badge_id` | `uuid` |  |
| `display_order` | `int4` |  Nullable |
| `is_featured` | `bool` |  Nullable |
| `display_settings` | `jsonb` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |

## Table `student_milestones`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `student_id` | `uuid` |  |
| `milestone_type` | `varchar` |  |
| `milestone_name` | `varchar` |  |
| `milestone_description` | `text` |  Nullable |
| `criteria` | `jsonb` |  Nullable |
| `progress_current` | `int4` |  Nullable |
| `progress_target` | `int4` |  |
| `achieved` | `bool` |  Nullable |
| `achieved_at` | `timestamptz` |  Nullable |
| `reward_given` | `bool` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |
| `updated_at` | `timestamptz` |  Nullable |

## Table `student_notifications`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `student_id` | `uuid` |  |
| `sender_id` | `uuid` |  Nullable |
| `title` | `varchar` |  |
| `message` | `text` |  |
| `notification_type` | `varchar` |  |
| `priority` | `varchar` |  Nullable |
| `is_read` | `bool` |  Nullable |
| `read_at` | `timestamptz` |  Nullable |
| `action_required` | `bool` |  Nullable |
| `action_url` | `text` |  Nullable |
| `metadata` | `jsonb` |  Nullable |
| `expires_at` | `timestamptz` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |

## Table `student_preferences`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `student_id` | `uuid` |  Unique |
| `reading_speed_preference` | `varchar` |  Nullable |
| `tutor_assistance_level` | `varchar` |  Nullable |
| `font_size` | `int4` |  Nullable |
| `theme` | `varchar` |  Nullable |
| `audio_enabled` | `bool` |  Nullable |
| `notifications_enabled` | `bool` |  Nullable |
| `gamification_enabled` | `bool` |  Nullable |
| `preferred_story_types` | `jsonb` |  Nullable |
| `accessibility_options` | `jsonb` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |
| `updated_at` | `timestamptz` |  Nullable |

## Table `student_progress`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `student_id` | `uuid` |  |
| `assignment_id` | `uuid` |  |
| `completed` | `bool` |  Nullable |
| `score` | `numeric` |  Nullable |
| `max_score` | `numeric` |  Nullable |
| `wpm` | `numeric` |  Nullable |
| `attempts` | `int4` |  Nullable |
| `time_spent_minutes` | `int4` |  Nullable |
| `tutor_feedback` | `jsonb` |  Nullable |
| `submitted_at` | `timestamptz` |  Nullable |
| `started_at` | `timestamptz` |  Nullable |
| `last_activity` | `timestamptz` |  Nullable |
| `answers` | `jsonb` |  Nullable |
| `vocabulary_learned` | `jsonb` |  Nullable |
| `reading_session_data` | `jsonb` |  Nullable |
| `completion_status` | `varchar` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |
| `updated_at` | `timestamptz` |  Nullable |
| `rubric_band` | `int4` |  Nullable |
| `rubric_label` | `text` |  Nullable |
| `rubric_descriptor` | `text` |  Nullable |
| `rubric_fraction` | `numeric` |  Nullable |
| `rubric_histogram` | `jsonb` |  Nullable |
| `grading_breakdown` | `jsonb` |  Nullable |
| `rubric_recorded_at` | `timestamptz` |  Nullable |
| `attempt_history` | `jsonb` |  Nullable |

## Table `student_rewards`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `student_id` | `uuid` |  |
| `teacher_id` | `uuid` |  |
| `class_reward_id` | `uuid` |  Nullable |
| `reward_type` | `varchar` |  |
| `reward_name` | `varchar` |  |
| `reward_description` | `text` |  Nullable |
| `reward_value` | `int4` |  Nullable |
| `earned_for` | `varchar` |  Nullable |
| `earned_at` | `timestamptz` |  Nullable |
| `is_acknowledged` | `bool` |  Nullable |
| `acknowledged_at` | `timestamptz` |  Nullable |
| `metadata` | `jsonb` |  Nullable |

## Table `student_sessions`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `student_id` | `uuid` |  |
| `assignment_id` | `uuid` |  Nullable |
| `session_type` | `varchar` |  |
| `started_at` | `timestamptz` |  Nullable |
| `ended_at` | `timestamptz` |  Nullable |
| `duration_seconds` | `int4` |  Nullable |
| `interaction_count` | `int4` |  Nullable |
| `session_data` | `jsonb` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |

## Table `subscriptions`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `user_id` | `uuid` |  |
| `stripe_customer_id` | `text` |  Nullable |
| `stripe_subscription_id` | `text` |  Nullable Unique |
| `plan_tier` | `text` |  |
| `status` | `text` |  |
| `period_start` | `timestamptz` |  Nullable |
| `period_end` | `timestamptz` |  Nullable |
| `billing_metadata` | `jsonb` |  |
| `created_at` | `timestamptz` |  |
| `updated_at` | `timestamptz` |  |

## Table `teacher_student_relationships`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `teacher_id` | `uuid` |  Nullable |
| `student_id` | `uuid` |  Nullable |
| `class_name` | `text` |  Nullable |
| `academic_year` | `text` |  Nullable |
| `active` | `bool` |  Nullable |
| `created_at` | `timestamp` |  Nullable |

## Table `tutor_interactions`

Stores AI tutor interactions for student progress tracking and parent/teacher review

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `user_id` | `uuid` |  Nullable |
| `story_id` | `text` |  |
| `question_id` | `text` |  Nullable |
| `attempt` | `int4` |  |
| `user_answer` | `text` |  Nullable |
| `correct_answer` | `text` |  Nullable |
| `result` | `text` |  |
| `feedback` | `text` |  Nullable |
| `interaction_type` | `text` |  |
| `question_text` | `text` |  Nullable |
| `story_context` | `text` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |

## Table `usage_counters`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `user_id` | `uuid` | Primary |
| `story_count_week` | `int4` |  |
| `week_start_date` | `date` | Primary |
| `created_at` | `timestamptz` |  Nullable |
| `updated_at` | `timestamptz` |  Nullable |

## Table `user_activity`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `int8` | Primary |
| `user_id` | `uuid` |  Nullable |
| `event_type` | `text` |  |
| `event_metadata` | `jsonb` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |
| `privacy_compliant` | `bool` |  Nullable |
| `ferpa_coppa_compliant` | `bool` |  Nullable |
| `pii_removed` | `bool` |  Nullable |

## Table `wpm_results`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `user_id` | `uuid` |  Nullable |
| `date` | `timestamptz` |  Nullable |
| `grade` | `text` |  Nullable |
| `story_type` | `text` |  Nullable |
| `start_time` | `int8` |  Nullable |
| `end_time` | `int8` |  Nullable |
| `wpm_time_seconds` | `int4` |  Nullable |
| `word_count` | `int4` |  Nullable |
| `wpm` | `int4` |  Nullable |

## Table `xp_log`

### Columns

| Name | Type | Constraints |
|------|------|-------------|
| `id` | `uuid` | Primary |
| `student_id` | `uuid` |  |
| `assignment_id` | `uuid` |  Nullable |
| `teacher_id` | `uuid` |  Nullable |
| `xp_value` | `int4` |  |
| `source` | `text` |  Nullable |
| `metadata` | `jsonb` |  Nullable |
| `recorded_at` | `timestamptz` |  Nullable |
| `created_at` | `timestamptz` |  Nullable |

