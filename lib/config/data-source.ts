export type DataSource = "static" | "supabase";

const DATA_SOURCE_LABELS: Record<DataSource, string> = {
  static: "하드코딩 데이터",
  supabase: "Supabase",
};

export function getDataSource(): DataSource {
  const dataSource = process.env.NEXT_PUBLIC_DATA_SOURCE;

  if (dataSource === "supabase") {
    return "supabase";
  }

  return "static";
}

export function getDataSourceLabel() {
  return DATA_SOURCE_LABELS[getDataSource()];
}
