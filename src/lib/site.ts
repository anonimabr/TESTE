// Dados do CAEV usados em todo o site. Trocar aqui atualiza todas as páginas.

export const contact = {
  // ESPAÇO RESERVADO: link do WhatsApp do administrador do grupo.
  // Colar aqui no formato "https://wa.me/55DDDNUMERO" (ex.: "https://wa.me/5521999999999").
  // Enquanto estiver vazio, o site mostra "em breve" no lugar do botão.
  adminWhatsappUrl: "",
  // ESPAÇO RESERVADO: e-mail de contato do CAEV (ex.: "caev@exemplo.com").
  // Enquanto estiver vazio, o site mostra "em breve" no lugar do botão.
  email: "",
  instagramUrl: "https://www.instagram.com/caevdireitouff/",
  instagramHandle: "@caevdireitouff",
};

export const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
  "Quero entrar no grupo do CAEV",
)}&body=${encodeURIComponent(
  "Olá, CAEV! Sou estudante de Direito da UFF e gostaria de entrar no grupo do centro acadêmico.\n\nNome:\nPeríodo:",
)}`;

export const officialRegulationsUrl =
  "https://direito.uff.br/regulamentos-de-tcc-ac-e-extensao-atualizados/";

export const regulations = [
  {
    id: "complementares",
    title: "Atividades Complementares",
    reference: "Resolução ESD/UFF nº 3, de 14 de novembro de 2023",
    summary:
      "Define quais atividades contam como horas complementares e como pedir o cômputo delas. São 220 horas a cumprir ao longo de todo o curso.",
    highlights: [
      "220 horas obrigatórias durante a graduação",
      "Eventos, cursos, monitoria, pesquisa e outras atividades podem contar",
      "Guarde os certificados: eles são exigidos no pedido de cômputo",
    ],
    url: "https://direito.uff.br/wp-content/uploads/sites/292/2023/11/BS_ano-LVII_n.-215_17.11.2023_Regulamento-Atividades-Complementares.pdf",
    linkLabel: "Abrir regulamento (PDF)",
  },
  {
    id: "extensao",
    title: "Atividades de Extensão",
    reference: "Boletim de Serviço UFF nº 216, de 21 de novembro de 2023",
    summary:
      "Estabelece como as atividades de extensão entram no currículo do curso e como a carga horária é registrada.",
    highlights: [
      "Extensão é a ponte entre a universidade e a sociedade",
      "Projetos, programas, cursos e eventos de extensão podem contar",
      "370 horas de atividades extensionistas, segundo o fluxograma do curso",
    ],
    url: officialRegulationsUrl,
    linkLabel: "Abrir na página oficial",
  },
];

export type Liga = { name: string; area: string; imageUrl?: string };

// Adicionar as ligas aqui conforme as imagens chegarem.
export const ligas: Liga[] = [];
