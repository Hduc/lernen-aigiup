export type Level = "A0" | "A1" | "A2" | "B1" | "B2";
export const levels: Level[] = ["A0", "A1", "A2", "B1", "B2"];

export type VocabularyEntry = {
  id: string;
  german: string;
  article?: "der" | "die" | "das";
  vietnamese: string;
  example: string;
  exampleVi: string;
  level: Level;
};

export const vocabulary: VocabularyEntry[] = [
  {id:"haus", german:"Haus", article:"das", vietnamese:"ngôi nhà", example:"Das Haus ist groß.", exampleVi:"Ngôi nhà rộng.", level:"A0"},
  {id:"wasser", german:"Wasser", article:"das", vietnamese:"nước", example:"Ich trinke Wasser.", exampleVi:"Tôi uống nước.", level:"A0"},
  {id:"buch", german:"Buch", article:"das", vietnamese:"quyển sách", example:"Das Buch ist neu.", exampleVi:"Quyển sách mới.", level:"A0"},
  {id:"apfel", german:"Apfel", article:"der", vietnamese:"quả táo", example:"Der Apfel ist rot.", exampleVi:"Quả táo màu đỏ.", level:"A0"},
  {id:"frau", german:"Frau", article:"die", vietnamese:"người phụ nữ; bà/cô", example:"Die Frau heißt Anna.", exampleVi:"Người phụ nữ tên Anna.", level:"A0"},
  {id:"mann", german:"Mann", article:"der", vietnamese:"người đàn ông", example:"Der Mann kommt aus Berlin.", exampleVi:"Người đàn ông đến từ Berlin.", level:"A0"},
  {id:"kind", german:"Kind", article:"das", vietnamese:"đứa trẻ", example:"Das Kind spielt.", exampleVi:"Đứa trẻ đang chơi.", level:"A0"},
  {id:"freund", german:"Freund", article:"der", vietnamese:"người bạn (nam)", example:"Mein Freund lernt Deutsch.", exampleVi:"Bạn tôi học tiếng Đức.", level:"A0"},
  {id:"freundin", german:"Freundin", article:"die", vietnamese:"người bạn (nữ)", example:"Meine Freundin wohnt hier.", exampleVi:"Bạn tôi sống ở đây.", level:"A0"},
  {id:"schule", german:"Schule", article:"die", vietnamese:"trường học", example:"Die Schule ist in der Nähe.", exampleVi:"Trường học ở gần đây.", level:"A1"},
  {id:"arbeit", german:"Arbeit", article:"die", vietnamese:"công việc", example:"Ich gehe zur Arbeit.", exampleVi:"Tôi đi làm.", level:"A1"},
  {id:"essen", german:"Essen", article:"das", vietnamese:"thức ăn; việc ăn", example:"Das Essen schmeckt gut.", exampleVi:"Món ăn ngon.", level:"A1"},
  {id:"sprechen", german:"sprechen", vietnamese:"nói, trò chuyện", example:"Wir sprechen Deutsch.", exampleVi:"Chúng tôi nói tiếng Đức.", level:"A1"},
  {id:"lernen", german:"lernen", vietnamese:"học", example:"Sie lernt jeden Tag.", exampleVi:"Cô ấy học mỗi ngày.", level:"A1"},
  {id:"wohnen", german:"wohnen", vietnamese:"sinh sống", example:"Wo wohnst du?", exampleVi:"Bạn sống ở đâu?", level:"A1"},
  {id:"brauchen", german:"brauchen", vietnamese:"cần", example:"Ich brauche mehr Zeit.", exampleVi:"Tôi cần thêm thời gian.", level:"A2"},
  {id:"vergessen", german:"vergessen", vietnamese:"quên", example:"Ich habe den Termin vergessen.", exampleVi:"Tôi đã quên lịch hẹn.", level:"A2"},
  {id:"erfahrung", german:"Erfahrung", article:"die", vietnamese:"kinh nghiệm", example:"Sie hat viel Erfahrung.", exampleVi:"Cô ấy có nhiều kinh nghiệm.", level:"B1"},
  {id:"entscheidung", german:"Entscheidung", article:"die", vietnamese:"quyết định", example:"Das war eine schwierige Entscheidung.", exampleVi:"Đó là một quyết định khó khăn.", level:"B1"},
  {id:"umwelt", german:"Umwelt", article:"die", vietnamese:"môi trường", example:"Wir müssen die Umwelt schützen.", exampleVi:"Chúng ta phải bảo vệ môi trường.", level:"B2"},
  {id:"voraussetzung", german:"Voraussetzung", article:"die", vietnamese:"điều kiện tiên quyết", example:"Gute Kenntnisse sind eine wichtige Voraussetzung.", exampleVi:"Kiến thức tốt là điều kiện quan trọng.", level:"B2"},
];
