const bancoQuestoes = [
  // BIOLOGIA (1 a 50)
  { materia: "Biologia", pergunta: "Qual organela funciona como a 'usina de energia' da célula, produzindo ATP através da respiração celular?", opcoes: ["Ribossomo", "Mitocôndria", "Lisossomo", "Complexo de Golgi"], certa: 1 },
  { materia: "Biologia", pergunta: "Para fazer fotossíntese e produzir glicose, qual gás as plantas absorvem do ar?", opcoes: ["Oxigênio (O₂)", "Nitrogênio (N₂)", "Gás carbônico (CO₂)", "Hidrogênio (H₂)"], certa: 2 },
  { materia: "Biologia", pergunta: "No RNA, a base nitrogenada timina não existe. Qual base entra no lugar dela?", opcoes: ["Adenina", "Citosina", "Guanina", "Uracila"], certa: 3 },
  { materia: "Biologia", pergunta: "Quando duas espécies vivem juntas, ambas se beneficiam e não conseguem sobreviver separadas, chamamos essa relação de:", opcoes: ["Mutualismo", "Comensalismo", "Parasitismo", "Competição"], certa: 0 },
  { materia: "Biologia", pergunta: "Qual divisão celular gera quatro células-filhas com metade dos cromossomos (essencial para formar gametas)?", opcoes: ["Mitose", "Bipartição", "Meiose", "Brotamento"], certa: 2 },
  { materia: "Biologia", pergunta: "Qual organela é responsável pela digestão intracelular, quebrando partículas e partes velhas da célula?", opcoes: ["Peroxissomo", "Lisossomo", "Centríolo", "Vacúolo"], certa: 1 },
  { materia: "Biologia", pergunta: "O sangue venoso (pobre em oxigênio) chega ao coração humano por qual câmara?", opcoes: ["Átrio esquerdo", "Ventrículo esquerdo", "Átrio direito", "Ventrículo direito"], certa: 2 },
  { materia: "Biologia", pergunta: "Qual vitamina é sintetizada pela pele humana com a ajuda da exposição aos raios solares?", opcoes: ["Vitamina C", "Vitamina D", "Vitamina A", "Vitamina K"], certa: 1 },
  { materia: "Biologia", pergunta: "Na cadeia alimentar, organismos como fungos e bactérias que reciclam a matéria orgânica são chamados de:", opcoes: ["Produtores", "Consumidores primários", "Decompositores", "Herbívoros"], certa: 2 },
  { materia: "Biologia", pergunta: "Qual estrutura do sistema nervoso é responsável pelo equilíbrio corporal e pela coordenação motora?", opcoes: ["Bulbo", "Cerebelo", "Hipotálamo", "Medula espinhal"], certa: 1 },
  { materia: "Biologia", pergunta: "Qual organela citoplasmática é responsável pela síntese de proteínas em todos os seres vivos?", opcoes: ["Ribossomo", "Retículo liso", "Cloroplasto", "Centrossomo"], certa: 0 },
  { materia: "Biologia", pergunta: "Qual tipo sanguíneo humano é considerado o doador universal de hemácias?", opcoes: ["AB+", "A-", "O-", "O+"], certa: 2 },
  { materia: "Biologia", pergunta: "Qual hormônio produzido pelo pâncreas reduz os níveis de glicose no sangue?", opcoes: ["Glucagon", "Adrenalina", "Insulina", "Tiroxina"], certa: 2 },
  { materia: "Biologia", pergunta: "A dengue, a febre amarela e a zika são doenças causadas por qual agente infeccioso?", opcoes: ["Bactérias", "Protozoários", "Vírus", "Fungos"], certa: 2 },
  { materia: "Biologia", pergunta: "Qual tecido vegetal é responsável por conduzir a seiva bruta (água e sais minerais) das raízes até as folhas?", opcoes: ["Floema", "Xilema", "Parênquima", "Colênquima"], certa: 1 },
  { materia: "Biologia", pergunta: "Qual é a unidade básica funcional e estrutural dos rins responsável pela filtração do sangue?", opcoes: ["Alvéolo", "Neurônio", "Néfron", "Hepatócito"], certa: 2 },
  { materia: "Biologia", pergunta: "Células procariontes, como as bactérias, diferenciam-se das eucariontes principalmente por não possuírem:", opcoes: ["Membrana plasmática", "Ribossomos", "Material genético", "Carioteca (envoltório nuclear)"], certa: 3 },
  { materia: "Biologia", pergunta: "Qual é o nome do pigmento verde presente nos cloroplastos essencial para absorver luz na fotossíntese?", opcoes: ["Hemoglobina", "Melanina", "Clorofila", "Caroteno"], certa: 2 },
  { materia: "Biologia", pergunta: "Na genética, um indivíduo que possui dois alelos iguais para uma característica (ex: AA ou aa) é chamado de:", opcoes: ["Heterozigoto", "Homozigoto", "Híbrido", "Recessivo"], certa: 1 },
  { materia: "Biologia", pergunta: "Qual órgão do sistema digestório humano produz a bile, substância que emulsifica gorduras?", opcoes: ["Pâncreas", "Estômago", "Fígado", "Vesícula biliar"], certa: 2 },
  { materia: "Biologia", pergunta: "Como é chamado o conjunto de todos os ecossistemas da Terra?", opcoes: ["Comunidade", "População", "Bioma", "Biosfera"], certa: 3 },
  { materia: "Biologia", pergunta: "Qual cientista propôs a teoria da evolução das espécies por meio da seleção natural?", opcoes: ["Gregor Mendel", "Louis Pasteur", "Charles Darwin", "Jean-Baptiste Lamarck"], certa: 2 },
  { materia: "Biologia", pergunta: "As trocas gasosas nos pulmões humanos ocorrem dentro de pequenas bolsas chamadas:", opcoes: ["Brônquios", "Alvéolos pulmonares", "Bronquíolos", "Traqueias"], certa: 1 },
  { materia: "Biologia", pergunta: "Qual grupo de plantas possui flores e frutos que protegem as sementes?", opcoes: ["Briófitas", "Pteridófitas", "Gimnospermas", "Angiospermas"], certa: 3 },
  { materia: "Biologia", pergunta: "A doença de Chagas é causada pelo protozoário Trypanosoma cruzi e transmitida pelas fezes de qual inseto?", opcoes: ["Mosquito-prego", "Barbeiro", "Aedes aegypti", "Mosca tsé-tsé"], certa: 1 },
  { materia: "Biologia", pergunta: "Qual é a função principal das plaquetas no sangue humano?", opcoes: ["Transportar oxigênio", "Defender contra vírus", "Coagulação sanguínea", "Produzir anticorpos"], certa: 2 },
  { materia: "Biologia", pergunta: "O processo de formação de RNA a partir de um molde de DNA é conhecido como:", opcoes: ["Tradução", "Replicação", "Transcrição", "Mutação"], certa: 2 },
  { materia: "Biologia", pergunta: "Qual estrutura celular vegetal confere rigidez e proteção externa à membrana plasmática?", opcoes: ["Parede celulósica", "Citoesqueleto", "Glicocálix", "Cápsula"], certa: 0 },
  { materia: "Biologia", pergunta: "Quantos cromossomos possui uma célula somática humana normal?", opcoes: ["23", "44", "46", "48"], certa: 2 },
  { materia: "Biologia", pergunta: "Qual glândula é considerada a 'mestra' do sistema endócrino por controlar várias outras glândulas?", opcoes: ["Tireoide", "Hipófise", "Suprarrenal", "Pineal"], certa: 1 },
  { materia: "Biologia", pergunta: "Os liquens são associações mutualísticas entre fungos e:", opcoes: ["Bactérias ou protozoários", "Algas ou cianobactérias", "Raízes de plantas", "Vírus"], certa: 1 },
  { materia: "Biologia", pergunta: "Qual é o maior bioma brasileiro em extensão territorial?", opcoes: ["Cerrado", "Mata Atlântica", "Amazônia", "Caatinga"], certa: 2 },
  { materia: "Biologia", pergunta: "Aranhas, escorpiões e carrapatos pertencem a qual classe dos artrópodes?", opcoes: ["Insetos", "Crustáceos", "Aracnídeos", "Miriápodes"], certa: 2 },
  { materia: "Biologia", pergunta: "A falta de vitamina C na alimentação humana pode causar qual doença?", opcoes: ["Raquitismo", "Escorbuto", "Beribéri", "Cegueira noturna"], certa: 1 },
  { materia: "Biologia", pergunta: "Qual fase da mitose é marcada pelo alinhamento dos cromossomos no plano equatorial (meio) da célula?", opcoes: ["Prófase", "Metáfase", "Anáfase", "Telófase"], certa: 1 },
  { materia: "Biologia", pergunta: "Qual gás é liberado como subproduto na etapa fotoquímica da fotossíntese?", opcoes: ["Gás carbônico", "Metano", "Oxigênio", "Monóxido de carbono"], certa: 2 },
  { materia: "Biologia", pergunta: "O movimento involuntário que empurra o alimento ao longo do esôfago e intestino chama-se:", opcoes: ["Peristaltismo", "Difusão", "Osmose", "Fagocitose"], certa: 0 },
  { materia: "Biologia", pergunta: "Qual tipo de reprodução assexuada ocorre quando uma bactéria se divide em duas células idênticas?", opcoes: ["Brotamento", "Bipartição (cissiparidade)", "Esporulação", "Fragmentação"], certa: 1 },
  { materia: "Biologia", pergunta: "Qual estrutura ocular humana é responsável por controlar a quantidade de luz que entra pela pupila?", opcoes: ["Retina", "Córnea", "Íris", "Cristalino"], certa: 2 },
  { materia: "Biologia", pergunta: "Os tubarões e as raias pertencem a qual grupo de peixes?", opcoes: ["Peixes ósseos (Osteíctes)", "Peixes cartilaginosos (Condrictes)", "Anfíbios", "Ciclostomados"], certa: 1 },
  { materia: "Biologia", pergunta: "Qual organela empacota, modifica e secreta proteínas produzidas no retículo endoplasmático?", opcoes: ["Complexo de Golgi", "Lisossomo", "Peroxissomo", "Nucléolo"], certa: 0 },
  { materia: "Biologia", pergunta: "Em qual região do sistema reprodutor feminino geralmente ocorre a fecundação do ovócito pelo espermatozoide?", opcoes: ["Útero", "Ovário", "Tuba uterina", "Vagina"], certa: 2 },
  { materia: "Biologia", pergunta: "As briófitas (como os musgos) são plantas de pequeno porte porque não possuem:", opcoes: ["Clorofila", "Vasos condutores de seiva", "Raízes", "Esporos"], certa: 1 },
  { materia: "Biologia", pergunta: "A relação ecológica em que um organismo se alimenta de outro da mesma espécie é chamada de:", opcoes: ["Predatismo", "Canibalismo", "Parasitismo", "Protocooperação"], certa: 1 },
  { materia: "Biologia", pergunta: "Qual é a proteína presente nos glóbulos vermelhos responsável pelo transporte de oxigênio?", opcoes: ["Queratina", "Colágeno", "Hemoglobina", "Actina"], certa: 2 },
  { materia: "Biologia", pergunta: "Qual destas doenças é causada por uma bactéria?", opcoes: ["Sarampo", "Tuberculose", "Malária", "Catapora"], certa: 1 },
  { materia: "Biologia", pergunta: "Na molécula de DNA, a adenina sempre se emparelha com qual base nitrogenada?", opcoes: ["Citosina", "Guanina", "Timina", "Uracila"], certa: 2 },
  { materia: "Biologia", pergunta: "O espaço microscópico entre dois neurônios por onde passam os neurotransmissores é a:", opcoes: ["Sinapse", "Bainha de mielina", "Dendrito", "Axônio"], certa: 0 },
  { materia: "Biologia", pergunta: "Qual bioma brasileiro é exclusivo do Brasil e possui vegetação adaptada ao clima semiárido?", opcoes: ["Pampa", "Pantanal", "Caatinga", "Cerrado"], certa: 2 },
  { materia: "Biologia", pergunta: "A passagem de água através de uma membrana semipermeável do meio menos concentrado para o mais concentrado é a:", opcoes: ["Transporte ativo", "Osmose", "Endocitose", "Plasmólise"], certa: 1 },

  // QUÍMICA (51 a 100)
  { materia: "Química", pergunta: "Qual é o número atômico (quantidade de prótons) do Carbono na tabela periódica?", opcoes: ["6", "12", "8", "14"], certa: 0 },
  { materia: "Química", pergunta: "Quando dois átomos compartilham pares de elétrons para ficarem estáveis, ocorre uma:", opcoes: ["Ligação iônica", "Ligação covalente", "Ligação metálica", "Interação dipolo-dipolo"], certa: 1 },
  { materia: "Química", pergunta: "Se você medir o pH de um líquido e o resultado for 3, essa substância é:", opcoes: ["Neutra", "Básica (alcalina)", "Ácida", "Salina"], certa: 2 },
  { materia: "Química", pergunta: "Qual destas fórmulas representa o ácido sulfúrico?", opcoes: ["HCl", "HNO₃", "H₂CO₃", "H₂SO₄"], certa: 3 },
  { materia: "Química", pergunta: "O gelo seco passa direto do estado sólido para o gasoso sem virar líquido. Qual o nome dessa mudança?", opcoes: ["Fusão", "Condensação", "Sublimação", "Ebulição"], certa: 2 },
  { materia: "Química", pergunta: "Qual é o símbolo químico do elemento Ouro na tabela periódica?", opcoes: ["Ag", "Ou", "Au", "Fe"], certa: 2 },
  { materia: "Química", pergunta: "A reação química entre um ácido e uma base sempre produz sal e:", opcoes: ["Gás hidrogênio", "Água", "Gás oxigênio", "Álcool"], certa: 1 },
  { materia: "Química", pergunta: "Qual destes gases é o mais abundante na atmosfera terrestre (cerca de 78%)?", opcoes: ["Oxigênio", "Gás carbônico", "Nitrogênio", "Argônio"], certa: 2 },
  { materia: "Química", pergunta: "Uma mistura homogênea formada por dois ou mais metais (como o bronze ou o aço) é chamada de:", opcoes: ["Coloide", "Liga metálica", "Suspensão", "Substância pura"], certa: 1 },
  { materia: "Química", pergunta: "Partículas subatômicas que ficam no núcleo do átomo e não possuem carga elétrica são os:", opcoes: ["Prótons", "Elétrons", "Nêutrons", "Íons"], certa: 2 },
  { materia: "Química", pergunta: "Os elementos da família 18 (8A) da tabela periódica, conhecidos pela alta estabilidade, são os:", opcoes: ["Halogênios", "Metais alcalinos", "Gases nobres", "Calcogênios"], certa: 2 },
  { materia: "Química", pergunta: "Qual é o símbolo químico do elemento Sódio?", opcoes: ["So", "Sd", "Na", "S"], certa: 2 },
  { materia: "Química", pergunta: "Quando um átomo neutro perde elétrons, ele se torna um íon com carga positiva chamado:", opcoes: ["Ânion", "Cátion", "Isótopo", "Isóbaro"], certa: 1 },
  { materia: "Química", pergunta: "Qual método de separação é mais indicado para separar uma mistura heterogênea de água e óleo?", opcoes: ["Filtração simples", "Destilação simples", "Decantação", "Peneiração"], certa: 2 },
  { materia: "Química", pergunta: "Qual é o único metal encontrado no estado líquido em temperatura ambiente (25 °C)?", opcoes: ["Chumbo", "Mercúrio", "Gálio", "Estanho"], certa: 1 },
  { materia: "Química", pergunta: "Na química orgânica, compostos formados exclusivamente por carbono e hidrogênio são chamados de:", opcoes: ["Álcoois", "Hidrocarbonetos", "Ésteres", "Cetonas"], certa: 1 },
  { materia: "Química", pergunta: "Qual é o número de massa (A) de um átomo que possui 11 prótons e 12 nêutrons?", opcoes: ["11", "12", "23", "1"], certa: 2 },
  { materia: "Química", pergunta: "A ferrugem que se forma no ferro exposto ao ar e à umidade é um exemplo de reação de:", opcoes: ["Neutralização", "Oxidação", "Saponificação", "Fermentação"], certa: 1 },
  { materia: "Química", pergunta: "Qual destas substâncias é uma base muito utilizada na fabricação de sabão (soda cáustica)?", opcoes: ["NaCl", "NaOH", "HCl", "CaCO₃"], certa: 1 },
  { materia: "Química", pergunta: "Átomos de um mesmo elemento químico que possuem o mesmo número de prótons, mas diferente número de nêutrons, são:", opcoes: ["Isóbaros", "Isótonos", "Isótopos", "Alótropos"], certa: 2 },
  { materia: "Química", pergunta: "Qual é o pH exato da água pura a 25 °C?", opcoes: ["0", "5", "7", "14"], certa: 2 },
  { materia: "Química", pergunta: "Uma reação química que libera calor para o ambiente (esquentando o recipiente) é classificada como:", opcoes: ["Endotérmica", "Exotérmica", "Isotérmica", "Catalítica"], certa: 1 },
  { materia: "Química", pergunta: "Qual é a função de um catalisador em uma reação química?", opcoes: ["Aumentar o rendimento final", "Aumentar a velocidade da reação", "Mudar os produtos formados", "Aumentar a energia de ativação"], certa: 1 },
  { materia: "Química", pergunta: "O diamante e o grafite são formas diferentes do mesmo elemento químico (carbono). Esse fenômeno chama-se:", opcoes: ["Isomeria", "Alotropia", "Polimerização", "Sublimação"], certa: 1 },
  { materia: "Química", pergunta: "Qual destas misturas é homogênea (apresenta apenas uma fase visual)?", opcoes: ["Água e areia", "Água e óleo", "Água e sal totalmente dissolvido", "Granito"], certa: 2 },
  { materia: "Química", pergunta: "Qual é a fórmula química do gás metano, principal componente do gás natural?", opcoes: ["C₂H₆", "CH₄", "CO₂", "C₃H₈"], certa: 1 },
  { materia: "Química", pergunta: "A ligação química formada pela transferência definitiva de elétrons entre um metal e um ametal é a:", opcoes: ["Covalente", "Iônica", "Metálica", "Força de London"], certa: 1 },
  { materia: "Química", pergunta: "Qual elemento químico possui o símbolo 'K' na tabela periódica?", opcoes: ["Criptônio", "Potássio", "Cálcio", "Fósforo"], certa: 1 },
  { materia: "Química", pergunta: "A passagem da água do estado líquido para o estado gasoso durante a fervura é chamada de:", opcoes: ["Condensação", "Liquefação", "Ebulição", "Solidificação"], certa: 2 },
  { materia: "Química", pergunta: "Qual é o grupo funcional característico dos álcoois orgânicos (como o etanol)?", opcoes: ["Carbonila (C=O)", "Hidroxila (-OH) ligada a carbono saturado", "Carboxila (-COOH)", "Amina (-NH₂)"], certa: 1 },
  { materia: "Química", pergunta: "O sal de cozinha comum é formado principalmente por qual composto químico?", opcoes: ["Cloreto de potássio (KCl)", "Cloreto de sódio (NaCl)", "Bicarbonato de sódio (NaHCO₃)", "Sulfato de cálcio (CaSO₄)"], certa: 1 },
  { materia: "Química", pergunta: "Na tabela periódica atual, os elementos estão organizados em ordem crescente de:", opcoes: ["Massa atômica", "Número atômico", "Raio atômico", "Eletronegatividade"], certa: 1 },
  { materia: "Química", pergunta: "Qual método separa os componentes do petróleo (como gasolina, diesel e querosene) por seus pontos de ebulição?", opcoes: ["Filtração a vácuo", "Destilação fracionada", "Centrifugação", "Catação"], certa: 1 },
  { materia: "Química", pergunta: "Qual é o elemento mais eletronegativo de toda a tabela periódica?", opcoes: ["Oxigênio", "Cloro", "Flúor", "Nitrogênio"], certa: 2 },
  { materia: "Química", pergunta: "A chuva ácida é agravada principalmente pela emissão na atmosfera de óxidos de enxofre e de:", opcoes: ["Hélio", "Nitrogênio", "Sódio", "Cálcio"], certa: 1 },
  { materia: "Química", pergunta: "Quantos elétrons cabem no máximo na primeira camada eletrônica (camada K) de um átomo?", opcoes: ["2", "8", "18", "32"], certa: 0 },
  { materia: "Química", pergunta: "O vinagre utilizado na culinária é uma solução aquosa que contém principalmente qual ácido?", opcoes: ["Ácido cítrico", "Ácido acético (etanoico)", "Ácido clorídrico", "Ácido lático"], certa: 1 },
  { materia: "Química", pergunta: "Qual propriedade física relaciona a massa de um material com o volume que ele ocupa (d = m/V)?", opcoes: ["Viscosidade", "Densidade", "Solubilidade", "Condutividade"], certa: 1 },
  { materia: "Química", pergunta: "Os elementos da família 1 (1A), exceto o hidrogênio, são conhecidos como:", opcoes: ["Metais alcalinoterrosos", "Metais alcalinos", "Halogênios", "Metais de transição"], certa: 1 },
  { materia: "Química", pergunta: "Qual cientista ficou famoso pela frase 'Na natureza nada se cria, nada se perde, tudo se transforma'?", opcoes: ["John Dalton", "Antoine Lavoisier", "Dmitri Mendeleev", "Ernest Rutherford"], certa: 1 },
  { materia: "Química", pergunta: "O número de Avogadro (6,02 × 10²³) representa a quantidade de entidades presentes em:", opcoes: ["1 grama de substância", "1 litro de gás", "1 mol", "1 átomo"], certa: 2 },
  { materia: "Química", pergunta: "Qual gás é produzido na fermentação alcoólica feita por leveduras para fazer o pão crescer?", opcoes: ["Oxigênio (O₂)", "Dióxido de carbono (CO₂)", "Hidrogênio (H₂)", "Amônia (NH₃)"], certa: 1 },
  { materia: "Química", pergunta: "Na eletrólise, o eletrodo onde ocorre a reação de oxidação (perda de elétrons) é chamado de:", opcoes: ["Cátodo", "Ânodo", "Ponte salina", "Eletrólito"], certa: 1 },
  { materia: "Química", pergunta: "Qual é o símbolo químico da Prata?", opcoes: ["Pr", "Pt", "Ag", "Au"], certa: 2 },
  { materia: "Química", pergunta: "Uma solução que contém mais soluto dissolvido do que o limite máximo de solubilidade naquela temperatura é:", opcoes: ["Insaturada", "Saturada", "Supersaturada", "Diluída"], certa: 2 },
  { materia: "Química", pergunta: "O gás ozônio, que protege a Terra contra raios ultravioleta, é formado por quantos átomos de oxigênio?", opcoes: ["2 (O₂)", "3 (O₃)", "4 (O₄)", "1 (O)"], certa: 1 },
  { materia: "Química", pergunta: "Qual modelo atômico ficou popularmente conhecido como 'modelo do pudim de passas'?", opcoes: ["Modelo de Dalton", "Modelo de Thomson", "Modelo de Rutherford", "Modelo de Bohr"], certa: 1 },
  { materia: "Química", pergunta: "Qual é a fórmula molecular da glicose?", opcoes: ["C₆H₁₂O₆", "C₁₂H₂₂O₁₁", "CH₃COOH", "C₂H₅OH"], certa: 0 },
  { materia: "Química", pergunta: "A transformação da água gasosa (vapor) em água líquida ao encostar em um copo gelado chama-se:", opcoes: ["Sublimação", "Fusão", "Condensação", "Vaporização"], certa: 2 },
  { materia: "Química", pergunta: "Qual elemento químico é a base de todas as moléculas orgânicas conhecidas?", opcoes: ["Silício", "Carbono", "Nitrogênio", "Oxigênio"], certa: 1 }
];

let questoesDaRodada = [];
let atual = 0;
let acertos = 0;

const elMateria = document.getElementById("materia");
const elContador = document.getElementById("contador");
const elPergunta = document.getElementById("pergunta");
const elOpcoes = document.getElementById("opcoes");
const btnProxima = document.getElementById("btn-proxima");
const telaQuiz = document.getElementById("tela-quiz");
const telaResultado = document.getElementById("tela-resultado");
const textoFinal = document.getElementById("texto-final");

function sortearQuestoes() {
  const copia = [...bancoQuestoes];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  questoesDaRodada = copia.slice(0, 10);
}

function mostrarQuestao() {
  btnProxima.classList.add("escondido");
  elOpcoes.innerHTML = "";

  const item = questoesDaRodada[atual];
  elMateria.textContent = item.materia;
  elContador.textContent = `${atual + 1} de ${questoesDaRodada.length}`;
  elPergunta.textContent = item.pergunta;

  item.opcoes.forEach((texto, index) => {
    const botao = document.createElement("button");
    botao.className = "opcao";
    botao.textContent = texto;
    botao.onclick = () => responder(index, botao);
    elOpcoes.appendChild(botao);
  });
}

function responder(escolhida, botaoClicado) {
  const item = questoesDaRodada[atual];
  const todosBotoes = elOpcoes.querySelectorAll("button");

  todosBotoes.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === item.certa) {
      btn.classList.add("certa");
    }
  });

  if (escolhida === item.certa) {
    acertos++;
  } else {
    botaoClicado.classList.add("errada");
  }

  btnProxima.classList.remove("escondido");
}

btnProxima.onclick = () => {
  atual++;
  if (atual < questoesDaRodada.length) {
    mostrarQuestao();
  } else {
    telaQuiz.classList.add("escondido");
    telaResultado.classList.remove("escondido");
    textoFinal.textContent = `Você acertou ${acertos} de ${questoesDaRodada.length} questões.`;
  }
};

function reiniciar() {
  atual = 0;
  acertos = 0;
  sortearQuestoes();
  telaResultado.classList.add("escondido");
  telaQuiz.classList.remove("escondido");
  mostrarQuestao();
}

sortearQuestoes();
mostrarQuestao();