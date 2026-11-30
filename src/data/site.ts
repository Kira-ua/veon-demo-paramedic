// Facts: veon/client.json only (phones, socials, prices W-F008 / W-F019).
export const phone = { tel: "tel:+380990350234", text: "+38 099 035 02 34", note: "оформлення замовлень, сервіс і рекламації" };
export const corp = [
  { tel: "tel:+380505755576", text: "+38 050 575 55 76", note: "корпоративний" },
  { tel: "tel:+380950229119", text: "+38 095 022 91 19", note: "корпоративний Київ" },
];
export const telegram = "https://t.me/ParamedicManager";
export const socials = [
  { name: "Telegram", href: telegram },
  { name: "Instagram", href: "https://www.instagram.com/paramedic.ua/" },
  { name: "Facebook", href: "https://www.facebook.com/paramedic.com.ua" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCRs022lygy5GxU1I5PIaqqA" },
];
export const emails = {
  info: "info@paramedic.ua",
  merchant: "merchant@paramedic.ua",
  complaint: "complaint@paramedic.ua",
};
export const note = "Розділ у розробці";
export const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const products = {
  ama: { name: "Аптечка автомобільна АМА-1 Євростандарт у кейсі з турнікетом", price: "2 699 грн", img: "ama1", alt: "Автомобільна аптечка АМА-1 Євростандарт у кейсі" },
  ifak: { name: "Набір PARAMEDIC IFAK (Basic)", price: "2 910 грн", img: "ifak", alt: "Набір PARAMEDIC IFAK Basic" },
  cat4: { name: "Комплект джгут-турнікет CAT Gen 7, 4 шт.", price: "6 579 грн", img: "cat4", alt: "Комплект із чотирьох турнікетів CAT Generation 7" },
  shelter: { name: "Набір рятувальний в укриття (з турнікетом)", price: "2 499 грн", img: "shelter", alt: "Набір рятувальний в укриття з турнікетом" },
};

export const videos = [
  { id: "J5JFrDGza8w", title: "Автоаптечки: вимоги, поради, рекомендації що покласти в аптечку, щоб врятувати життя в дорозі" },
  { id: "fvizWSBPqJE", title: "Огляд: джгути-турнікети SOF-T, CAT, SAM XT, TMT, Дніпро" },
  { id: "8ijBMCc_pRY", title: "Огляд тактичної аптечки для військових TCCC за системою MARCH" },
  { id: "Gz8WWPSI6e8", title: "Огляд медичних бандажів: Olaes, Білосніжка, Persys, Hartman, AirWrap" },
  { id: "S9SVsMWWXzs", title: "Предмет «Захист України» 2024–2025: спорядження для модулю «Домедична допомога в умовах бою»" },
  { id: "5OHoqmNncRs", title: "Відновлення прохідності дихальних шляхів: назо- та орофарингіальні, i-gel, ларингеальна маска" },
];
export const video = Object.fromEntries(videos.map((v) => [v.id, v.title]));
