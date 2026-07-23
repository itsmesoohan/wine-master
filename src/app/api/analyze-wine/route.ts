import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

const wineAnalysisTool: Anthropic.Tool = {
  name: "return_wine_analysis",
  description: "Return a structured analysis of the wine shown in the label photo.",
  strict: true,
  input_schema: {
    type: "object",
    properties: {
      name: { type: "string", description: "와인 이름 (한글 표기)" },
      englishName: { type: "string", description: "와인 이름 (원어 표기)" },
      winery: { type: "string", description: "와이너리 이름" },
      region: { type: "string", description: "예: '미국 · 나파 밸리'" },
      vintage: { type: "string", description: "빈티지 연도, 확인 불가 시 'NV' 또는 추정치" },
      grape: { type: "string", description: "포도 품종 구성" },
      priceRange: { type: "string", description: "예: '8만 원 ~ 11만 원대'" },
      rating: { type: "number", description: "1~5점 사이 예상 평점" },
      balance: {
        type: "object",
        properties: {
          sweetness: { type: "integer", description: "당도, 1(드라이)~5(스위트)" },
          acidity: { type: "integer", description: "산도, 1(부드러움)~5(상큼함)" },
          tannin: { type: "integer", description: "타닌, 1(부드러움)~5(떫음)" },
          body: { type: "integer", description: "바디, 1(가벼움)~5(묵직함)" },
        },
        required: ["sweetness", "acidity", "tannin", "body"],
        additionalProperties: false,
      },
      tastingTags: {
        type: "array",
        items: { type: "string" },
        description: "테이스팅 키워드 4~6개",
      },
      tastingNote: { type: "string", description: "2~3문장의 테이스팅 노트" },
      story: { type: "string", description: "와이너리/빈티지의 히스토리나 스토리, 2~3문장" },
      pairings: {
        type: "array",
        items: {
          type: "object",
          properties: {
            emoji: { type: "string" },
            name: { type: "string" },
          },
          required: ["emoji", "name"],
          additionalProperties: false,
        },
        description: "어울리는 음식 2~3가지",
      },
    },
    required: [
      "name",
      "englishName",
      "winery",
      "region",
      "vintage",
      "grape",
      "priceRange",
      "rating",
      "balance",
      "tastingTags",
      "tastingNote",
      "story",
      "pairings",
    ],
    additionalProperties: false,
  },
};

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("image");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "이미지가 필요합니다." }, { status: 400 });
  }

  const base64 = Buffer.from(await file.arrayBuffer()).toString("base64");
  const mediaType = file.type || "image/jpeg";

  try {
    const response = await client.messages.create({
      model: "claude-opus-4-8",
      max_tokens: 4096,
      thinking: { type: "adaptive" },
      tools: [
        { type: "web_search_20260209", name: "web_search", max_uses: 5 },
        wineAnalysisTool,
      ],
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mediaType as "image/jpeg" | "image/png" | "image/gif" | "image/webp",
                data: base64,
              },
            },
            {
              type: "text",
              text: "이 와인 라벨 사진을 분석해줘. 라벨에서 와이너리, 빈티지, 품종을 먼저 읽고, 필요하면 웹 검색으로 정확한 정보(가격대, 평점, 히스토리)를 확인해줘. 분석이 끝나면 반드시 return_wine_analysis 도구를 호출해서 결과를 반환해줘. 라벨이 흐릿하거나 일부만 보여도 최선의 추정으로 채워줘.",
            },
          ],
        },
      ],
    });

    const toolUse = response.content.find(
      (block): block is Anthropic.ToolUseBlock =>
        block.type === "tool_use" && block.name === "return_wine_analysis"
    );

    if (!toolUse) {
      return NextResponse.json(
        { error: "와인 정보를 인식하지 못했어요. 라벨이 잘 보이도록 다시 찍어주세요." },
        { status: 502 }
      );
    }

    return NextResponse.json(toolUse.input);
  } catch (err) {
    console.error("analyze-wine failed", err);
    return NextResponse.json({ error: "와인 분석 중 오류가 발생했어요." }, { status: 500 });
  }
}
