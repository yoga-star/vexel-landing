export type PostStatus =
  | 'draft'
  | 'awaiting_approval'
  | 'changes_requested'
  | 'approved'
  | 'published'
  | 'rejected';

export type PostChannel = 'instagram' | 'facebook' | 'both';
export type PostType = 'post' | 'reel' | 'story' | 'carousel';
export type RequestPriority = 'low' | 'medium' | 'urgent';
export type RequestStatus = 'new' | 'in_progress' | 'done';
export type AssetCategory = 'poster' | 'reel' | 'story' | 'document' | 'other';
export type MemberRole = 'owner' | 'member';

export interface Workspace {
  id: string;
  slug: string;
  name: string;
  logo_url: string | null;
  primary_color: string;
  instagram_handle: string | null;
  facebook_handle: string | null;
  website_url: string | null;
  created_at: string;
}

export interface WorkspaceMember {
  id: string;
  workspace_id: string;
  email: string;
  role: MemberRole;
  invited_at: string;
}

export interface ChannelStats {
  id: string;
  workspace_id: string;
  recorded_for_week_starting: string;
  instagram_followers: number | null;
  instagram_growth_weekly: number | null;
  facebook_followers: number | null;
  website_visitors: number | null;
  top_post_url: string | null;
  top_post_reach: number | null;
  top_post_thumbnail_url: string | null;
  notes: string | null;
  recorded_at: string;
}

export interface ContentPost {
  id: string;
  workspace_id: string;
  scheduled_date: string;
  scheduled_time: string | null;
  channel: PostChannel;
  post_type: PostType;
  caption: string;
  hashtags: string;
  media_urls: string[];
  status: PostStatus;
  created_at: string;
  updated_at: string;
}

export interface PostComment {
  id: string;
  post_id: string;
  author_email: string;
  message: string;
  is_change_request: boolean;
  created_at: string;
}

export interface UrgentRequest {
  id: string;
  workspace_id: string;
  requested_by_email: string;
  title: string;
  description: string | null;
  priority: RequestPriority;
  due_date: string | null;
  status: RequestStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Asset {
  id: string;
  workspace_id: string;
  file_name: string;
  file_url: string;
  file_type: string;
  file_size_bytes: number;
  category: AssetCategory;
  month_year: string;
  thumbnail_url: string | null;
  uploaded_by_email: string;
  created_at: string;
}

export interface ActivityLogEntry {
  id: string;
  workspace_id: string;
  actor_email: string;
  action: string;
  object_type: string | null;
  object_id: string | null;
  description: string | null;
  created_at: string;
}

export const STATUS_META: Record<
  PostStatus,
  { label: string; text: string; dot: string; border: string; bg: string }
> = {
  draft: {
    label: 'Draft',
    text: 'text-neutral-400',
    dot: 'bg-neutral-400',
    border: 'border-neutral-500/40',
    bg: 'bg-neutral-500/10',
  },
  awaiting_approval: {
    label: 'Awaiting Approval',
    text: 'text-amber-300',
    dot: 'bg-amber-400',
    border: 'border-amber-400/60',
    bg: 'bg-amber-400/10',
  },
  changes_requested: {
    label: 'Changes Requested',
    text: 'text-red-300',
    dot: 'bg-red-400',
    border: 'border-red-400/60',
    bg: 'bg-red-400/10',
  },
  approved: {
    label: 'Approved',
    text: 'text-emerald-300',
    dot: 'bg-emerald-400',
    border: 'border-emerald-400/60',
    bg: 'bg-emerald-400/10',
  },
  published: {
    label: 'Published',
    text: 'text-blue-300',
    dot: 'bg-blue-400',
    border: 'border-blue-400/60',
    bg: 'bg-blue-400/10',
  },
  rejected: {
    label: 'Rejected',
    text: 'text-neutral-500',
    dot: 'bg-neutral-500',
    border: 'border-neutral-600/60',
    bg: 'bg-neutral-700/10',
  },
};

export const PRIORITY_META: Record<
  RequestPriority,
  { label: string; text: string; dot: string; bg: string }
> = {
  low: {
    label: 'Low',
    text: 'text-neutral-300',
    dot: 'bg-neutral-400',
    bg: 'bg-neutral-500/15',
  },
  medium: {
    label: 'Medium',
    text: 'text-amber-200',
    dot: 'bg-amber-300',
    bg: 'bg-amber-400/15',
  },
  urgent: {
    label: 'Urgent',
    text: 'text-red-200',
    dot: 'bg-red-400',
    bg: 'bg-red-500/20',
  },
};
