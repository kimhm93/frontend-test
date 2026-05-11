import { getDataSource } from "@/lib/config/data-source";
import { staticSiteTemplates } from "@/lib/data/static-site-templates";

export type SiteTemplate = {
  id: string;
  name: string;
  description: string;
  sectionCount: number;
};

type SiteTemplateRow = {
  id: string;
  name: string;
  description: string;
  section_count: number;
};

export async function getSiteTemplates() {
  if (getDataSource() === "static") {
    return staticSiteTemplates;
  }

  const { createClient } = await import("@/lib/supabase/client");
  const supabase = createClient();
  const { data, error } = await supabase
    .from("templates")
    .select("id,name,description,section_count")
    .order("name");

  if (error) {
    throw error;
  }

  // DB 컬럼명은 snake_case, 화면 타입은 camelCase로 유지합니다.
  return (data as SiteTemplateRow[]).map((template) => ({
    id: template.id,
    name: template.name,
    description: template.description,
    sectionCount: template.section_count,
  }));
}
