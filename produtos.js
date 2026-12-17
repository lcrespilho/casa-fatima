// ============================================================
//  DADOS DA LOJA: é só este arquivo que você precisa editar.
// ============================================================

// Número do WhatsApp: 55 (Brasil) + DDD + número, só dígitos.
const WHATSAPP = "5511994320967";

// preco:   null mostra "Preço sob consulta". Para exibir o valor, use
//          ponto nos centavos. Exemplo: preco: 12.5  (vira R$ 12,50)
// sabores: deixe [] enquanto não houver lista. Exemplo:
//          sabores: ["Hibisco com laranja", "Camomila com maçã"]
// imagem:  para usar uma foto real, coloque o arquivo na pasta img/
//          e troque o caminho. Exemplo: "img/capsula-cafe.jpg"
const PRODUTOS = [
  {
    id: "capsula-cafe",
    nome: "Cápsula de Café",
    resumo: "Café solúvel já adoçado com eritritol.",
    ingredientes: "Café solúvel, eritritol.",
    preparo: "Acrescente 80 a 120 ml de água quente e aguarde dissolver completamente.",
    preco: null,
    sabores: [],
    imagem: "img/capsula-cafe.svg",
    cor: "#a9cfba",
  },
  {
    id: "capsula-cha",
    nome: "Cápsula de Chá",
    resumo: "Ervas e frutas desidratadas. Consulte os sabores disponíveis.",
    ingredientes: "Ervas, frutas desidratadas e eritritol.",
    preparo: "Acrescente 150 a 200 ml de água quente e aguarde dissolver completamente.",
    preco: null,
    sabores: [],
    imagem: "img/capsula-cha.svg",
    cor: "#f7bccb",
  },
  {
    id: "bombom-cappuccino",
    nome: "Bombom Cappuccino",
    resumo: "Chocolate meio amargo, café e canela.",
    ingredientes: "Chocolate meio amargo, leite em pó, canela, chocolate em pó 50%, café solúvel e bicarbonato.",
    preparo: "Acrescente leite quente e mexa até dissolver.",
    preco: null,
    sabores: [],
    imagem: "img/bombom-cappuccino.svg",
    cor: "#f5ad80",
  },
  {
    id: "esfera-chocolate",
    nome: "Esfera de Chocolate",
    resumo: "Casca de chocolate meio amargo com marshmallow.",
    ingredientes: "Chocolate meio amargo e marshmallow.",
    preparo: "Acrescente leite quente e mexa até dissolver.",
    preco: null,
    sabores: [],
    imagem: "img/esfera-chocolate.svg",
    cor: "#a9c3ee",
  },
];
