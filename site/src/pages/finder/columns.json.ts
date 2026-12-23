import { columnIndex } from "../../lib/column-index";

// 一覧に表示する記事と検索語だけを使う。除外品番や下書きは本番に出さない。
export async function GET() {
  return Response.json(await columnIndex());
}
