import { AdminCatalogManager } from '@/components/AdminCatalogManager';
import { AdminReviewsManager } from '@/components/AdminReviewsManager';

export default function AdminForgePage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
      <div className="border-b-[3px] border-comic-ink pb-5">
        <span className="makers-mark">MFA AAL2 &amp; Email Verified · Operations Console</span>
        <h1 className="font-comic text-4xl sm:text-5xl text-iron-900 mt-2">
          Forge Operations &amp; Admin Control Panel
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
        <div className="stitched-panel space-y-2">
          <p className="text-patina-600 font-bold uppercase tracking-wider">Production Pipeline</p>
          <p className="text-iron-900 text-sm">
            confirmed → printing → post_processing → quality_check → packed → shipped
          </p>
        </div>
        <div className="stitched-panel space-y-2">
          <p className="text-patina-600 font-bold uppercase tracking-wider">Confidential Cost Recipes</p>
          <p className="text-iron-900 text-sm">
            Protected by strict `is_admin()` RLS on `product_cost_recipes`, `materials`, and `expenses`.
          </p>
        </div>
        <div className="stitched-panel space-y-2">
          <p className="text-patina-600 font-bold uppercase tracking-wider">Custom Quote Queue</p>
          <p className="text-iron-900 text-sm">
            Review uploaded `.stl` / `.obj` / `.3mf` / `.step` meshes from `quote-uploads`.
          </p>
        </div>
      </div>

      <AdminCatalogManager />
      <AdminReviewsManager />
    </div>
  );
}
