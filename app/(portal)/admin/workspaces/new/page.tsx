import { requireAdmin } from '@/lib/portal/auth';
import NewWorkspaceForm from '@/components/portal/admin/NewWorkspaceForm';

export default async function NewWorkspacePage() {
  await requireAdmin();
  return (
    <div className="max-w-xl">
      <p className="label">New workspace</p>
      <h1 className="text-3xl font-extrabold tracking-tight mt-1 mb-6">Create a workspace</h1>
      <NewWorkspaceForm />
    </div>
  );
}
