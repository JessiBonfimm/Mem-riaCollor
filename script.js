// Acervo Oficial Unificado: RAL Classic Completo + Pantone + Belas Artes (Óleo, Aquarela, Acrílica, Guache, Pastel) + Padrões W3C
const CATALOGO_UNIFICADO = [
  // === CATÁLOGO OFICIAL RAL CLASSIC (Série 1000 - Amarelos e Beges) ===
  { nome: 'Bege Verde', hex: '#BEBD7F', tecnica: 'RAL 1000', grupo: 'ral' },
  { nome: 'Bege', hex: '#C2B078', tecnica: 'RAL 1001', grupo: 'ral' },
  { nome: 'Amarelo Areia', hex: '#C6A664', tecnica: 'RAL 1002', grupo: 'ral' },
  { nome: 'Amarelo Sinal', hex: '#E5BE01', tecnica: 'RAL 1003', grupo: 'ral' },
  { nome: 'Amarelo Ouro RAL', hex: '#CDA434', tecnica: 'RAL 1004', grupo: 'ral' },
  { nome: 'Amarelo Mel', hex: '#A98307', tecnica: 'RAL 1005', grupo: 'ral' },
  { nome: 'Amarelo Milho', hex: '#E4A010', tecnica: 'RAL 1006', grupo: 'ral' },
  { nome: 'Amarelo Narciso', hex: '#DC9D00', tecnica: 'RAL 1007', grupo: 'ral' },
  { nome: 'Amarelo Castanho', hex: '#8A6642', tecnica: 'RAL 1011', grupo: 'ral' },
  { nome: 'Amarelo Limão RAL', hex: '#C7B446', tecnica: 'RAL 1012', grupo: 'ral' },
  { nome: 'Branco Pérola RAL', hex: '#EAE6CA', tecnica: 'RAL 1013', grupo: 'ral' },
  { nome: 'Marfim RAL', hex: '#E1CC4F', tecnica: 'RAL 1014', grupo: 'ral' },
  { nome: 'Marfim Claro', hex: '#E6D690', tecnica: 'RAL 1015', grupo: 'ral' },
  { nome: 'Amarelo Enxofre', hex: '#EDFF21', tecnica: 'RAL 1016', grupo: 'ral' },
  { nome: 'Amarelo Açafrão', hex: '#F5D033', tecnica: 'RAL 1017', grupo: 'ral' },
  { nome: 'Amarelo Zinco', hex: '#F8F32B', tecnica: 'RAL 1018', grupo: 'ral' },
  { nome: 'Bege Cinza', hex: '#9E9764', tecnica: 'RAL 1019', grupo: 'ral' },
  { nome: 'Amarelo Oliva', hex: '#999950', tecnica: 'RAL 1020', grupo: 'ral' },
  { nome: 'Amarelo Colza', hex: '#F3DA0B', tecnica: 'RAL 1021', grupo: 'ral' },
  { nome: 'Amarelo Tráfego', hex: '#FAD201', tecnica: 'RAL 1023', grupo: 'ral' },
  { nome: 'Amarelo Ocre RAL', hex: '#AEA04B', tecnica: 'RAL 1024', grupo: 'ral' },
  { nome: 'Amarelo Luminoso', hex: '#FFFF00', tecnica: 'RAL 1026', grupo: 'ral' },
  { nome: 'Amarelo Curry', hex: '#9D9101', tecnica: 'RAL 1027', grupo: 'ral' },
  { nome: 'Amarelo Melão', hex: '#F4A900', tecnica: 'RAL 1028', grupo: 'ral' },
  { nome: 'Amarelo Giesta', hex: '#D6AE01', tecnica: 'RAL 1032', grupo: 'ral' },
  { nome: 'Amarelo Dália', hex: '#F3A505', tecnica: 'RAL 1033', grupo: 'ral' },
  { nome: 'Amarelo Pastel', hex: '#EFA94A', tecnica: 'RAL 1034', grupo: 'ral' },
  { nome: 'Bege Pérola', hex: '#6A5D4D', tecnica: 'RAL 1035', grupo: 'ral' },
  { nome: 'Ouro Pérola', hex: '#705335', tecnica: 'RAL 1036', grupo: 'ral' },
  { nome: 'Amarelo Sol', hex: '#F39F18', tecnica: 'RAL 1037', grupo: 'ral' },

  // === RAL CLASSIC (Série 2000 - Laranjas) ===
  { nome: 'Laranja Amarelado', hex: '#ED760E', tecnica: 'RAL 2000', grupo: 'ral' },
  { nome: 'Laranja Vermelho', hex: '#C93C20', tecnica: 'RAL 2001', grupo: 'ral' },
  { nome: 'Laranja Vermelhão', hex: '#CB2821', tecnica: 'RAL 2002', grupo: 'ral' },
  { nome: 'Laranja Pastel', hex: '#FF7514', tecnica: 'RAL 2003', grupo: 'ral' },
  { nome: 'Laranja Puro', hex: '#F44611', tecnica: 'RAL 2004', grupo: 'ral' },
  { nome: 'Laranja Luminoso', hex: '#FF2301', tecnica: 'RAL 2005', grupo: 'ral' },
  { nome: 'Laranja Claro Luminoso', hex: '#FFA420', tecnica: 'RAL 2007', grupo: 'ral' },
  { nome: 'Laranja Claro Brilhante', hex: '#F75E25', tecnica: 'RAL 2008', grupo: 'ral' },
  { nome: 'Laranja Tráfego', hex: '#F54021', tecnica: 'RAL 2009', grupo: 'ral' },
  { nome: 'Laranja Sinal', hex: '#D84B20', tecnica: 'RAL 2010', grupo: 'ral' },
  { nome: 'Laranja Profundo', hex: '#EC7C26', tecnica: 'RAL 2011', grupo: 'ral' },
  { nome: 'Laranja Salmão', hex: '#E55137', tecnica: 'RAL 2012', grupo: 'ral' },
  { nome: 'Laranja Pérola', hex: '#C35831', tecnica: 'RAL 2013', grupo: 'ral' },

  // === RAL CLASSIC (Série 3000 - Vermelhos) ===
  { nome: 'Vermelho Chama', hex: '#AF2B1E', tecnica: 'RAL 3000', grupo: 'ral' },
  { nome: 'Vermelho Sinal', hex: '#A52019', tecnica: 'RAL 3001', grupo: 'ral' },
  { nome: 'Vermelho Carmim RAL', hex: '#A2231D', tecnica: 'RAL 3002', grupo: 'ral' },
  { nome: 'Vermelho Rubi RAL', hex: '#9B111E', tecnica: 'RAL 3003', grupo: 'ral' },
  { nome: 'Vermelho Púrpura', hex: '#75151E', tecnica: 'RAL 3004', grupo: 'ral' },
  { nome: 'Vermelho Vinho RAL', hex: '#5E2129', tecnica: 'RAL 3005', grupo: 'ral' },
  { nome: 'Vermelho Preto', hex: '#412227', tecnica: 'RAL 3007', grupo: 'ral' },
  { nome: 'Vermelho Óxido RAL', hex: '#642424', tecnica: 'RAL 3009', grupo: 'ral' },
  { nome: 'Vermelho Castanho', hex: '#781F19', tecnica: 'RAL 3011', grupo: 'ral' },
  { nome: 'Vermelho Bege', hex: '#C1876B', tecnica: 'RAL 3012', grupo: 'ral' },
  { nome: 'Vermelho Tomate RAL', hex: '#A12312', tecnica: 'RAL 3013', grupo: 'ral' },
  { nome: 'Rosa Antigo RAL', hex: '#D36E70', tecnica: 'RAL 3014', grupo: 'ral' },
  { nome: 'Rosa Claro RAL', hex: '#EA899A', tecnica: 'RAL 3015', grupo: 'ral' },
  { nome: 'Vermelho Coral RAL', hex: '#B32821', tecnica: 'RAL 3016', grupo: 'ral' },
  { nome: 'Rosé RAL', hex: '#E63244', tecnica: 'RAL 3017', grupo: 'ral' },
  { nome: 'Vermelho Morango', hex: '#D53032', tecnica: 'RAL 3018', grupo: 'ral' },
  { nome: 'Vermelho Tráfego', hex: '#CC0605', tecnica: 'RAL 3020', grupo: 'ral' },
  { nome: 'Vermelho Salmão', hex: '#D95030', tecnica: 'RAL 3022', grupo: 'ral' },
  { nome: 'Vermelho Luminoso', hex: '#F80000', tecnica: 'RAL 3024', grupo: 'ral' },
  { nome: 'Vermelho Claro Luminoso', hex: '#FE0000', tecnica: 'RAL 3026', grupo: 'ral' },
  { nome: 'Vermelho Framboesa', hex: '#C51D34', tecnica: 'RAL 3027', grupo: 'ral' },
  { nome: 'Vermelho Puro', hex: '#CB3234', tecnica: 'RAL 3028', grupo: 'ral' },
  { nome: 'Vermelho Oriente', hex: '#B32428', tecnica: 'RAL 3031', grupo: 'ral' },
  { nome: 'Vermelho Rubi Pérola', hex: '#721422', tecnica: 'RAL 3032', grupo: 'ral' },
  { nome: 'Rosa Pérola', hex: '#B44C43', tecnica: 'RAL 3033', grupo: 'ral' },

  // === RAL CLASSIC (Série 4000 - Violetas) ===
  { nome: 'Lilás Vermelho', hex: '#6D3F5B', tecnica: 'RAL 4001', grupo: 'ral' },
  { nome: 'Violeta Vermelho', hex: '#922B3E', tecnica: 'RAL 4002', grupo: 'ral' },
  { nome: 'Violeta Urze', hex: '#DE4C8A', tecnica: 'RAL 4003', grupo: 'ral' },
  { nome: 'Violeta Bordô', hex: '#641C34', tecnica: 'RAL 4004', grupo: 'ral' },
  { nome: 'Lilás Azul', hex: '#6C4675', tecnica: 'RAL 4005', grupo: 'ral' },
  { nome: 'Púrpura Tráfego', hex: '#A03472', tecnica: 'RAL 4006', grupo: 'ral' },
  { nome: 'Violeta Púrpura RAL', hex: '#4A192C', tecnica: 'RAL 4007', grupo: 'ral' },
  { nome: 'Violeta Sinal', hex: '#924E7D', tecnica: 'RAL 4008', grupo: 'ral' },
  { nome: 'Violeta Pastel', hex: '#A18594', tecnica: 'RAL 4009', grupo: 'ral' },
  { nome: 'Telemagenta', hex: '#CF3476', tecnica: 'RAL 4010', grupo: 'ral' },
  { nome: 'Violeta Pérola', hex: '#8673A1', tecnica: 'RAL 4011', grupo: 'ral' },
  { nome: 'Amora Pérola', hex: '#6C6874', tecnica: 'RAL 4012', grupo: 'ral' },

  // === RAL CLASSIC (Série 5000 - Azuis) ===
  { nome: 'Azul Violeta', hex: '#354D73', tecnica: 'RAL 5000', grupo: 'ral' },
  { nome: 'Azul Verde RAL', hex: '#1F3438', tecnica: 'RAL 5001', grupo: 'ral' },
  { nome: 'Azul Ultramar RAL', hex: '#20214F', tecnica: 'RAL 5002', grupo: 'ral' },
  { nome: 'Azul Safira RAL', hex: '#1D1E33', tecnica: 'RAL 5003', grupo: 'ral' },
  { nome: 'Azul Preto', hex: '#18171C', tecnica: 'RAL 5004', grupo: 'ral' },
  { nome: 'Azul Sinal', hex: '#1E2460', tecnica: 'RAL 5005', grupo: 'ral' },
  { nome: 'Azul Brilhante RAL', hex: '#3E5F8A', tecnica: 'RAL 5007', grupo: 'ral' },
  { nome: 'Azul Cinza', hex: '#26252D', tecnica: 'RAL 5008', grupo: 'ral' },
  { nome: 'Azul Celeste RAL', hex: '#025669', tecnica: 'RAL 5009', grupo: 'ral' },
  { nome: 'Azul Genciana', hex: '#0E294B', tecnica: 'RAL 5010', grupo: 'ral' },
  { nome: 'Azul Aço RAL', hex: '#231A24', tecnica: 'RAL 5011', grupo: 'ral' },
  { nome: 'Azul Claro RAL', hex: '#3B83BD', tecnica: 'RAL 5012', grupo: 'ral' },
  { nome: 'Azul Cobalto RAL', hex: '#1E213D', tecnica: 'RAL 5013', grupo: 'ral' },
  { nome: 'Azul Pombo', hex: '#606E8C', tecnica: 'RAL 5014', grupo: 'ral' },
  { nome: 'Azul Céu RAL', hex: '#2271B3', tecnica: 'RAL 5015', grupo: 'ral' },
  { nome: 'Azul Tráfego', hex: '#063971', tecnica: 'RAL 5017', grupo: 'ral' },
  { nome: 'Azul Turquesa RAL', hex: '#3F888F', tecnica: 'RAL 5018', grupo: 'ral' },
  { nome: 'Azul Capri RAL', hex: '#1B5583', tecnica: 'RAL 5019', grupo: 'ral' },
  { nome: 'Azul Oceano', hex: '#1D334A', tecnica: 'RAL 5020', grupo: 'ral' },
  { nome: 'Azul Água', hex: '#256D7B', tecnica: 'RAL 5021', grupo: 'ral' },
  { nome: 'Azul Noite', hex: '#252850', tecnica: 'RAL 5022', grupo: 'ral' },
  { nome: 'Azul Distante', hex: '#49678D', tecnica: 'RAL 5023', grupo: 'ral' },
  { nome: 'Azul Pastel', hex: '#5D9B9B', tecnica: 'RAL 5024', grupo: 'ral' },
  { nome: 'Azul Genciana Pérola', hex: '#2A6478', tecnica: 'RAL 5025', grupo: 'ral' },
  { nome: 'Azul Noite Pérola', hex: '#102C54', tecnica: 'RAL 5026', grupo: 'ral' },

  // === RAL CLASSIC (Série 6000 - Verdes) ===
  { nome: 'Verde Patina', hex: '#316650', tecnica: 'RAL 6000', grupo: 'ral' },
  { nome: 'Verde Esmeralda RAL', hex: '#287233', tecnica: 'RAL 6001', grupo: 'ral' },
  { nome: 'Verde Folha', hex: '#2D572C', tecnica: 'RAL 6002', grupo: 'ral' },
  { nome: 'Verde Oliva RAL', hex: '#424632', tecnica: 'RAL 6003', grupo: 'ral' },
  { nome: 'Verde Azul', hex: '#1F3A3D', tecnica: 'RAL 6004', grupo: 'ral' },
  { nome: 'Verde Musgo RAL', hex: '#2F4538', tecnica: 'RAL 6005', grupo: 'ral' },
  { nome: 'Oliva Cinza', hex: '#3E3B32', tecnica: 'RAL 6006', grupo: 'ral' },
  { nome: 'Verde Garrafa', hex: '#343B29', tecnica: 'RAL 6007', grupo: 'ral' },
  { nome: 'Verde Castanho', hex: '#39352A', tecnica: 'RAL 6008', grupo: 'ral' },
  { nome: 'Verde Abeto', hex: '#31372B', tecnica: 'RAL 6009', grupo: 'ral' },
  { nome: 'Verde Grama', hex: '#35682D', tecnica: 'RAL 6010', grupo: 'ral' },
  { nome: 'Verde Reseda', hex: '#587246', tecnica: 'RAL 6011', grupo: 'ral' },
  { nome: 'Verde Preto', hex: '#343E40', tecnica: 'RAL 6012', grupo: 'ral' },
  { nome: 'Verde Junco', hex: '#6C7156', tecnica: 'RAL 6013', grupo: 'ral' },
  { nome: 'Oliva Amarelo', hex: '#47402E', tecnica: 'RAL 6014', grupo: 'ral' },
  { nome: 'Oliva Preto', hex: '#3B3C36', tecnica: 'RAL 6015', grupo: 'ral' },
  { nome: 'Verde Turquesa RAL', hex: '#1E5945', tecnica: 'RAL 6016', grupo: 'ral' },
  { nome: 'Verde Maio', hex: '#4C9141', tecnica: 'RAL 6017', grupo: 'ral' },
  { nome: 'Verde Amarelado', hex: '#57A639', tecnica: 'RAL 6018', grupo: 'ral' },
  { nome: 'Verde Pastel', hex: '#BDECB6', tecnica: 'RAL 6019', grupo: 'ral' },
  { nome: 'Verde Cromo', hex: '#2E3A23', tecnica: 'RAL 6020', grupo: 'ral' },
  { nome: 'Verde Pálido', hex: '#89AC76', tecnica: 'RAL 6021', grupo: 'ral' },
  { nome: 'Oliva Castanho', hex: '#25221B', tecnica: 'RAL 6022', grupo: 'ral' },
  { nome: 'Verde Tráfego', hex: '#308446', tecnica: 'RAL 6024', grupo: 'ral' },
  { nome: 'Verde Samambaia', hex: '#3D642D', tecnica: 'RAL 6025', grupo: 'ral' },
  { nome: 'Verde Opala', hex: '#015D52', tecnica: 'RAL 6026', grupo: 'ral' },
  { nome: 'Verde Claro RAL', hex: '#84C3BE', tecnica: 'RAL 6027', grupo: 'ral' },
  { nome: 'Verde Pinho RAL', hex: '#2C5545', tecnica: 'RAL 6028', grupo: 'ral' },
  { nome: 'Verde Menta RAL', hex: '#20603D', tecnica: 'RAL 6029', grupo: 'ral' },
  { nome: 'Verde Sinal', hex: '#317F43', tecnica: 'RAL 6032', grupo: 'ral' },
  { nome: 'Turquesa Menta', hex: '#497E76', tecnica: 'RAL 6033', grupo: 'ral' },
  { nome: 'Turquesa Pastel', hex: '#7FB5B5', tecnica: 'RAL 6034', grupo: 'ral' },
  { nome: 'Verde Pérola', hex: '#1C542D', tecnica: 'RAL 6035', grupo: 'ral' },
  { nome: 'Verde Opala Pérola', hex: '#193737', tecnica: 'RAL 6036', grupo: 'ral' },
  { nome: 'Verde Puro', hex: '#008F39', tecnica: 'RAL 6037', grupo: 'ral' },
  { nome: 'Verde Luminoso', hex: '#00BB2D', tecnica: 'RAL 6038', grupo: 'ral' },

  // === RAL CLASSIC (Série 7000 - Cinzas) ===
  { nome: 'Cinza Esquilo', hex: '#78858B', tecnica: 'RAL 7000', grupo: 'ral' },
  { nome: 'Cinza Prata RAL', hex: '#8A9597', tecnica: 'RAL 7001', grupo: 'ral' },
  { nome: 'Cinza Oliva', hex: '#7E7B52', tecnica: 'RAL 7002', grupo: 'ral' },
  { nome: 'Cinza Musgo', hex: '#6C7059', tecnica: 'RAL 7003', grupo: 'ral' },
  { nome: 'Cinza Sinal', hex: '#969992', tecnica: 'RAL 7004', grupo: 'ral' },
  { nome: 'Cinza Rato', hex: '#646B63', tecnica: 'RAL 7005', grupo: 'ral' },
  { nome: 'Cinza Bege', hex: '#6D6552', tecnica: 'RAL 7006', grupo: 'ral' },
  { nome: 'Cinza Cáqui', hex: '#6A5F31', tecnica: 'RAL 7008', grupo: 'ral' },
  { nome: 'Cinza Verde', hex: '#4D5645', tecnica: 'RAL 7009', grupo: 'ral' },
  { nome: 'Cinza Lona', hex: '#4C514A', tecnica: 'RAL 7010', grupo: 'ral' },
  { nome: 'Cinza Ferro', hex: '#434B4D', tecnica: 'RAL 7011', grupo: 'ral' },
  { nome: 'Cinza Basalto', hex: '#4E5754', tecnica: 'RAL 7012', grupo: 'ral' },
  { nome: 'Cinza Castanho', hex: '#464531', tecnica: 'RAL 7013', grupo: 'ral' },
  { nome: 'Cinza Ardósia RAL', hex: '#434750', tecnica: 'RAL 7015', grupo: 'ral' },
  { nome: 'Cinza Antracite', hex: '#293133', tecnica: 'RAL 7016', grupo: 'ral' },
  { nome: 'Cinza Preto', hex: '#23282B', tecnica: 'RAL 7021', grupo: 'ral' },
  { nome: 'Cinza Sombra', hex: '#332F2C', tecnica: 'RAL 7022', grupo: 'ral' },
  { nome: 'Cinza Concreto', hex: '#686C5E', tecnica: 'RAL 7023', grupo: 'ral' },
  { nome: 'Cinza Grafite RAL', hex: '#474A51', tecnica: 'RAL 7024', grupo: 'ral' },
  { nome: 'Cinza Granito', hex: '#2F353B', tecnica: 'RAL 7026', grupo: 'ral' },
  { nome: 'Cinza Pedra', hex: '#8B8C7A', tecnica: 'RAL 7030', grupo: 'ral' },
  { nome: 'Cinza Azul', hex: '#474B4E', tecnica: 'RAL 7031', grupo: 'ral' },
  { nome: 'Cinza Seixo', hex: '#B8B799', tecnica: 'RAL 7032', grupo: 'ral' },
  { nome: 'Cinza Cimento', hex: '#7D8471', tecnica: 'RAL 7033', grupo: 'ral' },
  { nome: 'Cinza Amarelo', hex: '#8F8B66', tecnica: 'RAL 7034', grupo: 'ral' },
  { nome: 'Cinza Claro RAL', hex: '#CBD0CC', tecnica: 'RAL 7035', grupo: 'ral' },
  { nome: 'Cinza Platina', hex: '#7F7679', tecnica: 'RAL 7036', grupo: 'ral' },
  { nome: 'Cinza Poeira', hex: '#7D7F7D', tecnica: 'RAL 7037', grupo: 'ral' },
  { nome: 'Cinza Ágata', hex: '#B5B8B1', tecnica: 'RAL 7038', grupo: 'ral' },
  { nome: 'Cinza Quartzo', hex: '#6C6960', tecnica: 'RAL 7039', grupo: 'ral' },
  { nome: 'Cinza Janela', hex: '#9DA1AA', tecnica: 'RAL 7040', grupo: 'ral' },
  { nome: 'Cinza Tráfego A', hex: '#8D948D', tecnica: 'RAL 7042', grupo: 'ral' },
  { nome: 'Cinza Tráfego B', hex: '#4E5452', tecnica: 'RAL 7043', grupo: 'ral' },
  { nome: 'Cinza Seda', hex: '#CAC4B0', tecnica: 'RAL 7044', grupo: 'ral' },
  { nome: 'Telecinza 1', hex: '#909090', tecnica: 'RAL 7045', grupo: 'ral' },
  { nome: 'Telecinza 2', hex: '#82898F', tecnica: 'RAL 7046', grupo: 'ral' },
  { nome: 'Telecinza 4', hex: '#D0D0D0', tecnica: 'RAL 7047', grupo: 'ral' },
  { nome: 'Cinza Rato Pérola', hex: '#898176', tecnica: 'RAL 7048', grupo: 'ral' },

  // === RAL CLASSIC (Séries 8000 e 9000) ===
  { nome: 'Castanho Verde', hex: '#826C34', tecnica: 'RAL 8000', grupo: 'ral' },
  { nome: 'Castanho Ocre', hex: '#955F20', tecnica: 'RAL 8001', grupo: 'ral' },
  { nome: 'Castanho Sinal', hex: '#6C3B2A', tecnica: 'RAL 8002', grupo: 'ral' },
  { nome: 'Castanho Argila', hex: '#734222', tecnica: 'RAL 8003', grupo: 'ral' },
  { nome: 'Castanho Cobre', hex: '#8E402A', tecnica: 'RAL 8004', grupo: 'ral' },
  { nome: 'Castanho Fulvo', hex: '#59351F', tecnica: 'RAL 8007', grupo: 'ral' },
  { nome: 'Castanho Oliva', hex: '#6F4F28', tecnica: 'RAL 8008', grupo: 'ral' },
  { nome: 'Castanho Noz', hex: '#5B3A29', tecnica: 'RAL 8011', grupo: 'ral' },
  { nome: 'Castanho Vermelho', hex: '#592321', tecnica: 'RAL 8012', grupo: 'ral' },
  { nome: 'Castanho Sépia', hex: '#382C1E', tecnica: 'RAL 8014', grupo: 'ral' },
  { nome: 'Castanho Castanha', hex: '#633A34', tecnica: 'RAL 8015', grupo: 'ral' },
  { nome: 'Castanho Mogno', hex: '#4C2F27', tecnica: 'RAL 8016', grupo: 'ral' },
  { nome: 'Castanho Chocolate', hex: '#45322E', tecnica: 'RAL 8017', grupo: 'ral' },
  { nome: 'Castanho Cinza', hex: '#403A3A', tecnica: 'RAL 8019', grupo: 'ral' },
  { nome: 'Castanho Preto', hex: '#212121', tecnica: 'RAL 8022', grupo: 'ral' },
  { nome: 'Castanho Laranja', hex: '#A65E2E', tecnica: 'RAL 8023', grupo: 'ral' },
  { nome: 'Castanho Bege', hex: '#79553D', tecnica: 'RAL 8024', grupo: 'ral' },
  { nome: 'Castanho Pálido', hex: '#755C48', tecnica: 'RAL 8025', grupo: 'ral' },
  { nome: 'Castanho Terracota', hex: '#4E3B31', tecnica: 'RAL 8028', grupo: 'ral' },
  { nome: 'Cobre Pérola', hex: '#763C28', tecnica: 'RAL 8029', grupo: 'ral' },
  { nome: 'Branco Creme', hex: '#FDF4E3', tecnica: 'RAL 9001', grupo: 'ral' },
  { nome: 'Branco Cinza', hex: '#E7EBDA', tecnica: 'RAL 9002', grupo: 'ral' },
  { nome: 'Branco Sinal', hex: '#F4F4F4', tecnica: 'RAL 9003', grupo: 'ral' },
  { nome: 'Preto Sinal', hex: '#282828', tecnica: 'RAL 9004', grupo: 'ral' },
  { nome: 'Preto Azeviche', hex: '#0A0A0A', tecnica: 'RAL 9005', grupo: 'ral' },
  { nome: 'Alumínio Branco', hex: '#A5A5A5', tecnica: 'RAL 9006', grupo: 'ral' },
  { nome: 'Alumínio Cinza', hex: '#8F8F8F', tecnica: 'RAL 9007', grupo: 'ral' },
  { nome: 'Branco Puro', hex: '#FFFFFF', tecnica: 'RAL 9010', grupo: 'ral' },
  { nome: 'Preto Grafite', hex: '#1C1C1C', tecnica: 'RAL 9011', grupo: 'ral' },
  { nome: 'Branco Tráfego', hex: '#F6F6F6', tecnica: 'RAL 9016', grupo: 'ral' },
  { nome: 'Preto Tráfego', hex: '#1E1E1E', tecnica: 'RAL 9017', grupo: 'ral' },
  { nome: 'Branco Papiro', hex: '#D7D7D7', tecnica: 'RAL 9018', grupo: 'ral' },
  { nome: 'Prata Pérola', hex: '#9C9C9C', tecnica: 'RAL 9022', grupo: 'ral' },
  { nome: 'Cinza Escuro Pérola', hex: '#828282', tecnica: 'RAL 9023', grupo: 'ral' },

  // === PANTONE OFICIAL ===
  { nome: 'Azul Cerúleo Pantone', hex: '#9BB7D4', tecnica: 'Pantone 15-4020', grupo: 'pantone' },
  { nome: 'Rosa Fúcsia Pantone', hex: '#C74375', tecnica: 'Pantone 17-2031', grupo: 'pantone' },
  { nome: 'Vermelho Verdadeiro', hex: '#BF1932', tecnica: 'Pantone 19-1664', grupo: 'pantone' },
  { nome: 'Aqua Sky', hex: '#7BC4C4', tecnica: 'Pantone 14-4811', grupo: 'pantone' },
  { nome: 'Lírio Tigre', hex: '#E2583E', tecnica: 'Pantone 17-1456', grupo: 'pantone' },
  { nome: 'Turquesa Azul', hex: '#53B0AE', tecnica: 'Pantone 15-5217', grupo: 'pantone' },
  { nome: 'Dólar de Areia', hex: '#DECDBE', tecnica: 'Pantone 13-1106', grupo: 'pantone' },
  { nome: 'Pimenta Chili', hex: '#9B1B30', tecnica: 'Pantone 19-1557', grupo: 'pantone' },
  { nome: 'Íris Azul', hex: '#5A5B9F', tecnica: 'Pantone 18-3943', grupo: 'pantone' },
  { nome: 'Mimosa', hex: '#F0C05A', tecnica: 'Pantone 14-0848', grupo: 'pantone' },
  { nome: 'Turquesa Pantone', hex: '#45B5AA', tecnica: 'Pantone 15-5519', grupo: 'pantone' },
  { nome: 'Madressilva', hex: '#D94F70', tecnica: 'Pantone 18-2120', grupo: 'pantone' },
  { nome: 'Tangerina Tango', hex: '#DD4124', tecnica: 'Pantone 17-1463', grupo: 'pantone' },
  { nome: 'Esmeralda Pantone', hex: '#009473', tecnica: 'Pantone 17-5641', grupo: 'pantone' },
  { nome: 'Orquídea Radiante', hex: '#B163A3', tecnica: 'Pantone 18-3224', grupo: 'pantone' },
  { nome: 'Marsala', hex: '#955251', tecnica: 'Pantone 18-1438', grupo: 'pantone' },
  { nome: 'Rosa Quartzo', hex: '#F7CAC9', tecnica: 'Pantone 13-1520', grupo: 'pantone' },
  { nome: 'Azul Serenity', hex: '#92A8D1', tecnica: 'Pantone 15-3919', grupo: 'pantone' },
  { nome: 'Greenery', hex: '#88B04B', tecnica: 'Pantone 15-0343', grupo: 'pantone' },
  { nome: 'Ultra Violet', hex: '#5F4B8B', tecnica: 'Pantone 18-3838', grupo: 'pantone' },
  { nome: 'Living Coral', hex: '#FF6F61', tecnica: 'Pantone 16-1546', grupo: 'pantone' },
  { nome: 'Classic Blue', hex: '#0F4C81', tecnica: 'Pantone 19-4052', grupo: 'pantone' },
  { nome: 'Ultimate Gray', hex: '#939597', tecnica: 'Pantone 17-5104', grupo: 'pantone' },
  { nome: 'Illuminating', hex: '#F5DF4D', tecnica: 'Pantone 13-0647', grupo: 'pantone' },
  { nome: 'Very Peri', hex: '#6667AB', tecnica: 'Pantone 17-3938', grupo: 'pantone' },
  { nome: 'Viva Magenta', hex: '#BB2649', tecnica: 'Pantone 18-1750', grupo: 'pantone' },
  { nome: 'Peach Fuzz', hex: '#FFBE98', tecnica: 'Pantone 13-1023', grupo: 'pantone' },
  { nome: 'Mocha Mousse', hex: '#A47864', tecnica: 'Pantone 17-1230', grupo: 'pantone' },
  { nome: 'Azul Tiffany', hex: '#0ABAB5', tecnica: 'Pantone 1837', grupo: 'pantone' },

  // === TINTAS ARTÍSTICAS (ÓLEO, AQUARELA, ACRÍLICA, GUACHE, PASTEL) ===
  { nome: 'Branco de Titânio', hex: '#FDFDFB', tecnica: 'Óleo · PW6', grupo: 'tintas' },
  { nome: 'Branco de Zinco', hex: '#F7F9FA', tecnica: 'Óleo · PW4', grupo: 'tintas' },
  { nome: 'Branco de Chumbo', hex: '#F4F1EA', tecnica: 'Óleo · PW1', grupo: 'tintas' },
  { nome: 'Amarelo de Nápoles', hex: '#FADA5E', tecnica: 'Óleo · PY41', grupo: 'tintas' },
  { nome: 'Amarelo Cádmio Claro', hex: '#FFF017', tecnica: 'Óleo · PY35', grupo: 'tintas' },
  { nome: 'Amarelo Cádmio Médio', hex: '#FFD300', tecnica: 'Óleo · PY35', grupo: 'tintas' },
  { nome: 'Amarelo Cádmio Escuro', hex: '#FFB300', tecnica: 'Óleo · PO20', grupo: 'tintas' },
  { nome: 'Amarelo Indiano', hex: '#E3A857', tecnica: 'Óleo · PY110', grupo: 'tintas' },
  { nome: 'Ocre Amarelo', hex: '#CC7722', tecnica: 'Óleo · PY43', grupo: 'tintas' },
  { nome: 'Ocre Dourado', hex: '#C68E17', tecnica: 'Óleo · PY42', grupo: 'tintas' },
  { nome: 'Ocre Vermelho', hex: '#9E472A', tecnica: 'Óleo · PR102', grupo: 'tintas' },
  { nome: 'Laranja Cádmio', hex: '#ED872D', tecnica: 'Óleo · PO20', grupo: 'tintas' },
  { nome: 'Vermelhão Chinês', hex: '#E34234', tecnica: 'Óleo · PR106', grupo: 'tintas' },
  { nome: 'Vermelho Cádmio Claro', hex: '#E62E25', tecnica: 'Óleo · PR108', grupo: 'tintas' },
  { nome: 'Vermelho Cádmio Escuro', hex: '#A91D22', tecnica: 'Óleo · PR108', grupo: 'tintas' },
  { nome: 'Vermelho Veneziano', hex: '#C80815', tecnica: 'Óleo · PR101', grupo: 'tintas' },
  { nome: 'Vermelho Indiano', hex: '#9E3B33', tecnica: 'Óleo · PR101', grupo: 'tintas' },
  { nome: 'Carmesim de Alizarina', hex: '#E32636', tecnica: 'Óleo · PR83', grupo: 'tintas' },
  { nome: 'Laca de Garanca Rosa', hex: '#E66771', tecnica: 'Óleo · NR9', grupo: 'tintas' },
  { nome: 'Magenta Quinacridona', hex: '#9A2A5A', tecnica: 'Óleo · PR122', grupo: 'tintas' },
  { nome: 'Violeta Cobalto', hex: '#7D3C98', tecnica: 'Óleo · PV14', grupo: 'tintas' },
  { nome: 'Violeta Ultramar', hex: '#5C2D91', tecnica: 'Óleo · PV15', grupo: 'tintas' },
  { nome: 'Violeta Dioxazina', hex: '#3B1E54', tecnica: 'Óleo · PV23', grupo: 'tintas' },
  { nome: 'Azul Ultramar Francês', hex: '#1B3F8B', tecnica: 'Óleo · PB29', grupo: 'tintas' },
  { nome: 'Azul Cobalto', hex: '#0047AB', tecnica: 'Óleo · PB28', grupo: 'tintas' },
  { nome: 'Azul Cerúleo Óleo', hex: '#007BA7', tecnica: 'Óleo · PB35', grupo: 'tintas' },
  { nome: 'Azul da Prússia', hex: '#003153', tecnica: 'Óleo · PB27', grupo: 'tintas' },
  { nome: 'Azul Ftalocianina', hex: '#0F2D6B', tecnica: 'Óleo · PB15', grupo: 'tintas' },
  { nome: 'Azul Indantreno', hex: '#1C2841', tecnica: 'Óleo · PB60', grupo: 'tintas' },
  { nome: 'Azul Manganês', hex: '#03A89E', tecnica: 'Óleo · PB33', grupo: 'tintas' },
  { nome: 'Verde Viridian', hex: '#40826D', tecnica: 'Óleo · PG18', grupo: 'tintas' },
  { nome: 'Verde Terra', hex: '#5F7161', tecnica: 'Óleo · PG23', grupo: 'tintas' },
  { nome: 'Verde Óxido de Cromo', hex: '#4F7942', tecnica: 'Óleo · PG17', grupo: 'tintas' },
  { nome: 'Verde Vexiga', hex: '#507D2A', tecnica: 'Óleo · PG36', grupo: 'tintas' },
  { nome: 'Verde Hooker', hex: '#49796B', tecnica: 'Óleo · PG8', grupo: 'tintas' },
  { nome: 'Verde Ftalocianina', hex: '#123524', tecnica: 'Óleo · PG7', grupo: 'tintas' },
  { nome: 'Terra de Siena Natural', hex: '#D08B46', tecnica: 'Óleo · PBr7', grupo: 'tintas' },
  { nome: 'Terra de Siena Queimada', hex: '#8A3324', tecnica: 'Óleo · PBr7', grupo: 'tintas' },
  { nome: 'Terra de Sombra Natural', hex: '#635147', tecnica: 'Óleo · PBr7', grupo: 'tintas' },
  { nome: 'Terra de Sombra Queimada', hex: '#4A2C2A', tecnica: 'Óleo · PBr7', grupo: 'tintas' },
  { nome: 'Marrom Van Dyck', hex: '#413026', tecnica: 'Óleo · NBr8', grupo: 'tintas' },
  { nome: 'Asfalto (Betume)', hex: '#2B2118', tecnica: 'Óleo · NBr6', grupo: 'tintas' },
  { nome: 'Cinza de Payne', hex: '#404A56', tecnica: 'Óleo · PBk19', grupo: 'tintas' },
  { nome: 'Preto Marfim', hex: '#232020', tecnica: 'Óleo · PBk9', grupo: 'tintas' },
  { nome: 'Preto de Marte', hex: '#1C1C1E', tecnica: 'Óleo · PBk11', grupo: 'tintas' },
  { nome: 'Amarelo Aureolina', hex: '#FDEE00', tecnica: 'Aquarela · PY40', grupo: 'tintas' },
  { nome: 'Amarelo Gamboge', hex: '#E49B0F', tecnica: 'Aquarela · PY150', grupo: 'tintas' },
  { nome: 'Ouro Quinacridona', hex: '#B87A14', tecnica: 'Aquarela · PO49', grupo: 'tintas' },
  { nome: 'Vermelho Pirrol', hex: '#D92121', tecnica: 'Aquarela · PR254', grupo: 'tintas' },
  { nome: 'Rosa Ópera', hex: '#FF3399', tecnica: 'Aquarela · PR122', grupo: 'tintas' },
  { nome: 'Rosa Potter', hex: '#C98A8B', tecnica: 'Aquarela · PR233', grupo: 'tintas' },
  { nome: 'Carmim Quinacridona', hex: '#9E1B32', tecnica: 'Aquarela · PR206', grupo: 'tintas' },
  { nome: 'Violeta Quinacridona', hex: '#7A2E63', tecnica: 'Aquarela · PV19', grupo: 'tintas' },
  { nome: 'Azul Antuérpia', hex: '#005A8C', tecnica: 'Aquarela · PB27', grupo: 'tintas' },
  { nome: 'Azul Turquesa Cobalto', hex: '#00A693', tecnica: 'Aquarela · PB36', grupo: 'tintas' },
  { nome: 'Azul Índigo Natural', hex: '#263056', tecnica: 'Aquarela · PB66', grupo: 'tintas' },
  { nome: 'Azul Sodalita', hex: '#3B445B', tecnica: 'Aquarela · Mineral', grupo: 'tintas' },
  { nome: 'Verde Cobalto', hex: '#3D9140', tecnica: 'Aquarela · PG50', grupo: 'tintas' },
  { nome: 'Verde Perileno', hex: '#23362B', tecnica: 'Aquarela · PBk31', grupo: 'tintas' },
  { nome: 'Verde Serpente', hex: '#6C7D47', tecnica: 'Aquarela · Mineral', grupo: 'tintas' },
  { nome: 'Tinta Neutra', hex: '#383842', tecnica: 'Aquarela · PBk6', grupo: 'tintas' },
  { nome: 'Cinza Davy', hex: '#555D50', tecnica: 'Aquarela · PG17', grupo: 'tintas' },
  { nome: 'Goma-Guta', hex: '#D99B26', tecnica: 'Aquarela · NY24', grupo: 'tintas' },
  { nome: 'Caput Mortuum', hex: '#592720', tecnica: 'Aquarela · PR101', grupo: 'tintas' },
  { nome: 'Amarelo Primário Guache', hex: '#FFE600', tecnica: 'Guache · PY3', grupo: 'tintas' },
  { nome: 'Rosa Bengala', hex: '#E84A8A', tecnica: 'Guache · PR122', grupo: 'tintas' },
  { nome: 'Azul Ciano Primário', hex: '#009EE3', tecnica: 'Guache · PB15:3', grupo: 'tintas' },
  { nome: 'Verde Cipreste', hex: '#2D5A27', tecnica: 'Guache · PG36', grupo: 'tintas' },
  { nome: 'Marrom Havane', hex: '#6F4E37', tecnica: 'Guache · PBr7', grupo: 'tintas' },
  { nome: 'Amarelo Hansa Claro', hex: '#F9E814', tecnica: 'Acrílica · PY3', grupo: 'tintas' },
  { nome: 'Laranja Pirrol', hex: '#F2552C', tecnica: 'Acrílica · PO73', grupo: 'tintas' },
  { nome: 'Vermelho Naftol', hex: '#E03C31', tecnica: 'Acrílica · PR112', grupo: 'tintas' },
  { nome: 'Verde Teal Acrílico', hex: '#006D77', tecnica: 'Acrílica · PB15', grupo: 'tintas' },
  { nome: 'Ouro Iridescente', hex: '#D4AF37', tecnica: 'Acrílica · Mica', grupo: 'tintas' },
  { nome: 'Lápis-Lazúli', hex: '#26619C', tecnica: 'Pigmento · Mineral', grupo: 'tintas' },
  { nome: 'Malaquita Natural', hex: '#1FA055', tecnica: 'Pigmento · Mineral', grupo: 'tintas' },
  { nome: 'Azurita', hex: '#1B5E91', tecnica: 'Pigmento · Mineral', grupo: 'tintas' },
  { nome: 'Azul Egípcio', hex: '#1034A6', tecnica: 'Pigmento · Histórico', grupo: 'tintas' },
  { nome: 'Azul Klein', hex: '#002FA7', tecnica: 'IKB Oficial', grupo: 'tintas' },
  { nome: 'Púrpura de Tiro', hex: '#66023C', tecnica: 'Pigmento · Histórico', grupo: 'tintas' },
  { nome: 'Sanguínea', hex: '#9E3623', tecnica: 'Pastel · Óxido', grupo: 'tintas' },
  { nome: 'Bistre', hex: '#3D2B1F', tecnica: 'Nanquim · Fuligem', grupo: 'tintas' },

  // === PADRÕES W3C / CSS ===
  { nome: 'Carmesim W3C', hex: '#DC143C', tecnica: 'W3C · Crimson', grupo: 'w3c' },
  { nome: 'Rosa Choque', hex: '#FF1493', tecnica: 'W3C · DeepPink', grupo: 'w3c' },
  { nome: 'Rosa Fúcsia', hex: '#FF00FF', tecnica: 'W3C · Fuchsia', grupo: 'w3c' },
  { nome: 'Laranja Coral', hex: '#FF7F50', tecnica: 'W3C · Coral', grupo: 'w3c' },
  { nome: 'Amarelo Ouro W3C', hex: '#FFD700', tecnica: 'W3C · Gold', grupo: 'w3c' },
  { nome: 'Verde Menta W3C', hex: '#98FF98', tecnica: 'W3C · Mint', grupo: 'w3c' },
  { nome: 'Verde Água', hex: '#7FFFD4', tecnica: 'W3C · Aquamarine', grupo: 'w3c' },
  { nome: 'Verde Chartreuse', hex: '#7FFF00', tecnica: 'W3C · Chartreuse', grupo: 'w3c' },
  { nome: 'Ciano', hex: '#00FFFF', tecnica: 'W3C · Cyan', grupo: 'w3c' },
  { nome: 'Turquesa W3C', hex: '#40E0D0', tecnica: 'W3C · Turquoise', grupo: 'w3c' },
  { nome: 'Azul Royal', hex: '#4169E1', tecnica: 'W3C · RoyalBlue', grupo: 'w3c' },
  { nome: 'Azul Celeste W3C', hex: '#87CEEB', tecnica: 'W3C · SkyBlue', grupo: 'w3c' },
  { nome: 'Azul Ardósia', hex: '#6A5ACD', tecnica: 'W3C · SlateBlue', grupo: 'w3c' },
  { nome: 'Azul Índigo', hex: '#4B0082', tecnica: 'W3C · Indigo', grupo: 'w3c' },
  { nome: 'Lavanda', hex: '#E6E6FA', tecnica: 'W3C · Lavender', grupo: 'w3c' },
  { nome: 'Orquídea', hex: '#DA70D6', tecnica: 'W3C · Orchid', grupo: 'w3c' },
  { nome: 'Canela', hex: '#D2691E', tecnica: 'W3C · Chocolate', grupo: 'w3c' },
  { nome: 'Bege W3C', hex: '#F5F5DC', tecnica: 'W3C · Beige', grupo: 'w3c' },
  { nome: 'Branco Neve', hex: '#FFFAFA', tecnica: 'W3C · Snow', grupo: 'w3c' },
  { nome: 'Cinza Prata W3C', hex: '#C0C0C0', tecnica: 'W3C · Silver', grupo: 'w3c' }
];

// Deduplicação automática mantendo 100% de cores únicas
const ACERVO_UNICO = [];
const nomesVistos = new Set();
const hexVistos = new Set();
for (const item of CATALOGO_UNIFICADO) {
  const hexNorm = item.hex.toUpperCase();
  const nomeNorm = item.nome.toLowerCase();
  if (!nomesVistos.has(nomeNorm) && !hexVistos.has(hexNorm)) {
    nomesVistos.add(nomeNorm);
    hexVistos.add(hexNorm);
    ACERVO_UNICO.push({ ...item, hex: hexNorm });
  }
}

const CONFIG_NIVEL = {
  20: { cols: 8, colsMobile: 5, compacto: false, rotulo: 'Nível Fácil' },
  40: { cols: 10, colsMobile: 8, compacto: true, rotulo: 'Nível Médio' },
  60: { cols: 12, colsMobile: 8, compacto: true, rotulo: 'Nível Difícil' },
  100: { cols: 16, colsMobile: 10, compacto: true, rotulo: 'Nível Extrema' }
};

// Referências DOM
const tabuleiro = document.getElementById('tabuleiro');
const elBadgeCores = document.getElementById('badge-total-cores');
const elFiltro = document.getElementById('filtro-catalogo');
const elNivel = document.getElementById('nivel');
const elFasePill = document.getElementById('fase-pill');
const elFaseSub = document.getElementById('fase-atual-sub');
const elPares = document.getElementById('pares');
const elPercentual = document.getElementById('percentual');
const elBarraProgresso = document.getElementById('barra-progresso');
const elJogadas = document.getElementById('jogadas');
const elPrecisao = document.getElementById('precisao');
const elTempo = document.getElementById('tempo');
const elRecorde = document.getElementById('recorde');
const btnEspiar = document.getElementById('btn-espiar');
const btnFaseAnterior = document.getElementById('btn-fase-anterior');
const btnSom = document.getElementById('btn-som');

const modalVitoria = document.getElementById('modal-vitoria');
const elModalBadge = document.getElementById('modal-badge-recorde');
const elTituloVitoria = document.getElementById('titulo-vitoria');
const elResumoVitoria = document.getElementById('resumo-vitoria');
const elStatJogadas = document.getElementById('stat-jogadas');
const elStatTempo = document.getElementById('stat-tempo');
const elStatPrecisao = document.getElementById('stat-precisao');

// Estado da partida
let cartasViradas = [];
let bloqueado = false;
let jogadas = 0;
let paresEncontrados = 0;
let totalPares = 20;
let faseAtual = 1;
let catalogoAtual = 'todos';
let segundos = 0;
let timer = null;
let iniciou = false;
let espiou = false;
let somAtivo = true;

// Sintetizador Web Audio API leve (zero dependências externas)
let audioCtx = null;
function tocarSom(tipo) {
  if (!somAtivo) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const agora = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (tipo === 'virar') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, agora);
      osc.frequency.exponentialRampToValueAtTime(680, agora + 0.06);
      gain.gain.setValueAtTime(0.06, agora);
      gain.gain.exponentialRampToValueAtTime(0.001, agora + 0.07);
      osc.start(agora);
      osc.stop(agora + 0.07);
    } else if (tipo === 'acerto') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(587.33, agora);
      osc.frequency.setValueAtTime(880, agora + 0.08);
      gain.gain.setValueAtTime(0.09, agora);
      gain.gain.exponentialRampToValueAtTime(0.001, agora + 0.22);
      osc.start(agora);
      osc.stop(agora + 0.22);
    } else if (tipo === 'vitoria') {
      const notas = [523.25, 659.25, 783.99, 1046.5];
      notas.forEach((freq, i) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = 'triangle';
        o.connect(g);
        g.connect(audioCtx.destination);
        o.frequency.setValueAtTime(freq, agora + i * 0.09);
        g.gain.setValueAtTime(0.08, agora + i * 0.09);
        g.gain.exponentialRampToValueAtTime(0.001, agora + i * 0.09 + 0.28);
        o.start(agora + i * 0.09);
        o.stop(agora + i * 0.09 + 0.28);
      });
    }
  } catch (_) {}
}

function obterAcervoFiltrado() {
  if (catalogoAtual === 'todos') return ACERVO_UNICO;
  const filtrado = ACERVO_UNICO.filter((c) => c.grupo === catalogoAtual);
  return filtrado.length > 0 ? filtrado : ACERVO_UNICO;
}

function criarGeradorSeed(seed) {
  let estado = seed >>> 0;
  return function () {
    estado = (estado * 1664525 + 1013904223) >>> 0;
    return estado / 4294967296;
  };
}

function embaralharComSeed(lista, seed) {
  const rand = criarGeradorSeed(seed);
  const arr = [...lista];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function selecionarCoresDaFase(quantidade, nivel, fase) {
  const base = obterAcervoFiltrado();
  const totalBase = base.length;
  const ciclo = Math.floor(((fase - 1) * quantidade) / totalBase);
  const acervoEmbaralhado = embaralharAleatorio(base);

  const inicio = ((fase - 1) * quantidade) % totalBase;
  const selecionadas = [];

  for (let i = 0; i < quantidade; i++) {
    const cor = acervoEmbaralhado[(inicio + i) % totalBase];
    selecionadas.push({
      ...cor,
      id: `f${fase}_c${i}`
    });
  }

  return selecionadas;
}

function chaveFaseSalva() {
  return `memoriacollor_pro_fase_${catalogoAtual}_n${totalPares}`;
}

function chaveRecorde() {
  return `memoriacollor_pro_rec_${catalogoAtual}_n${totalPares}_f${faseAtual}`;
}

function carregarFaseDoNivel() {
  const salva = Number(localStorage.getItem(chaveFaseSalva()));
  faseAtual = salva >= 1 ? salva : 1;
}

function salvarFaseDoNivel() {
  localStorage.setItem(chaveFaseSalva(), String(faseAtual));
}

function atualizarRecordeUI() {
  const salvo = localStorage.getItem(chaveRecorde());
  elRecorde.textContent = salvo ? `${salvo} jog.` : '--';
}

function formatarTempo(seg) {
  const min = String(Math.floor(seg / 60)).padStart(2, '0');
  const sec = String(seg % 60).padStart(2, '0');
  return `${min}:${sec}`;
}

function iniciarCronometro() {
  if (iniciou) return;
  iniciou = true;
  timer = setInterval(() => {
    segundos++;
    elTempo.textContent = formatarTempo(segundos);
  }, 1000);
}

function pararCronometro() {
  clearInterval(timer);
  timer = null;
}

function embaralharAleatorio(lista) {
  const arr = [...lista];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function atualizarProgressoUI() {
  const pct = Math.round((paresEncontrados / totalPares) * 100);
  elPares.textContent = `${paresEncontrados} / ${totalPares}`;
  elPercentual.textContent = `${pct}%`;
  elBarraProgresso.style.width = `${pct}%`;

  const precisao = jogadas === 0 ? 100 : Math.min(100, Math.round((paresEncontrados / jogadas) * 100));
  elPrecisao.textContent = `${precisao}% precisão`;
}

function iniciarJogo() {
  pararCronometro();
  totalPares = Number(elNivel.value);
  catalogoAtual = elFiltro.value;

  const baseAtual = obterAcervoFiltrado();
  elBadgeCores.textContent = `${baseAtual.length} cores oficiais`;

  const cfg = CONFIG_NIVEL[totalPares] || { cols: 8, colsMobile: 5, compacto: false, rotulo: 'Nível' };
  tabuleiro.style.setProperty('--cols', cfg.cols);
  tabuleiro.style.setProperty('--rows', Math.ceil((totalPares * 2) / cfg.cols));
  tabuleiro.style.setProperty('--cols-mobile', cfg.colsMobile);
  tabuleiro.classList.toggle('compacto', cfg.compacto);

  cartasViradas = [];
  bloqueado = false;
  jogadas = 0;
  paresEncontrados = 0;
  segundos = 0;
  iniciou = false;
  espiou = false;

  btnEspiar.disabled = false;
  btnFaseAnterior.disabled = faseAtual <= 1;

  elFasePill.textContent = `Fase ${faseAtual}`;
  elFaseSub.textContent = `${cfg.rotulo} · Fase ${faseAtual}`;
  elJogadas.textContent = '0';
  elTempo.textContent = '00:00';
  modalVitoria.classList.remove('ativo');
  atualizarProgressoUI();
  atualizarRecordeUI();

  const coresDaFase = selecionarCoresDaFase(totalPares, totalPares, faseAtual);
  const baralho = embaralharAleatorio([...coresDaFase, ...coresDaFase]);

  tabuleiro.innerHTML = '';
  const fragmento = document.createDocumentFragment();

  baralho.forEach((cor) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'carta';
    btn.dataset.id = cor.id;
    btn.title = `${cor.nome} — ${cor.tecnica} (${cor.hex})`;
    btn.setAttribute('aria-label', 'Carta cromática fechada');

    btn.innerHTML = `
      <div class="carta-face carta-frente"></div>
      <div class="carta-face carta-verso">
        <div class="carta-amostra" style="background-color: ${cor.hex};"></div>
        <div class="carta-etiqueta">
          <span class="carta-nome">${cor.nome}</span>
          <div class="carta-meta">
            <span>${cor.tecnica}</span>
            <span>${cor.hex}</span>
          </div>
        </div>
      </div>
    `;

    btn.addEventListener('click', () => virarCarta(btn));
    fragmento.appendChild(btn);
  });

  tabuleiro.appendChild(fragmento);
}

function virarCarta(carta) {
  if (bloqueado || carta.classList.contains('virada') || carta.classList.contains('combinada')) {
    return;
  }

  iniciarCronometro();
  tocarSom('virar');
  carta.classList.add('virada');
  cartasViradas.push(carta);

  if (cartasViradas.length === 2) {
    jogadas++;
    elJogadas.textContent = String(jogadas);
    verificarPar();
  }
}

function verificarPar() {
  const [c1, c2] = cartasViradas;
  const acertou = c1.dataset.id === c2.dataset.id;

  if (acertou) {
    tocarSom('acerto');
    c1.classList.add('combinada');
    c2.classList.add('combinada');
    cartasViradas = [];
    paresEncontrados++;
    atualizarProgressoUI();

    if (paresEncontrados === totalPares) {
      finalizarJogo();
    }
  } else {
    atualizarProgressoUI();
    bloqueado = true;
    setTimeout(() => {
      c1.classList.remove('virada');
      c2.classList.remove('virada');
      cartasViradas = [];
      bloqueado = false;
    }, 680);
  }
}

function espiarCartas() {
  if (bloqueado || espiou) return;
  espiou = true;
  bloqueado = true;
  btnEspiar.disabled = true;

  const naoCombinadas = document.querySelectorAll('.carta:not(.combinada)');
  naoCombinadas.forEach((c) => c.classList.add('virada'));

  setTimeout(() => {
    naoCombinadas.forEach((c) => {
      if (!cartasViradas.includes(c)) {
        c.classList.remove('virada');
      }
    });
    bloqueado = false;
  }, 3000);
}

function finalizarJogo() {
  pararCronometro();
  tocarSom('vitoria');

  const recordeAtual = Number(localStorage.getItem(chaveRecorde()));
  const precisaoFinal = Math.min(100, Math.round((paresEncontrados / jogadas) * 100));

  if (!recordeAtual || jogadas < recordeAtual) {
    localStorage.setItem(chaveRecorde(), String(jogadas));
    atualizarRecordeUI();
    elModalBadge.textContent = 'Novo Recorde da Fase!';
  } else {
    elModalBadge.textContent = 'Fase Concluída';
  }

  elTituloVitoria.textContent = `Fase ${faseAtual} Dominada!`;
  elResumoVitoria.textContent = `Você identificou todos os ${totalPares} pares oficiais com sucesso.`;
  elStatJogadas.textContent = String(jogadas);
  elStatTempo.textContent = formatarTempo(segundos);
  elStatPrecisao.textContent = `${precisaoFinal}%`;
  modalVitoria.classList.add('ativo');
}

function irParaFase(novaFase) {
  faseAtual = Math.max(1, novaFase);
  salvarFaseDoNivel();
  iniciarJogo();
}

// Eventos
document.getElementById('btn-reiniciar').addEventListener('click', iniciarJogo);
document.getElementById('btn-repetir-fase').addEventListener('click', iniciarJogo);
document.getElementById('btn-avancar-vitoria').addEventListener('click', () => irParaFase(faseAtual + 1));
document.getElementById('btn-proxima-fase').addEventListener('click', () => irParaFase(faseAtual + 1));
btnFaseAnterior.addEventListener('click', () => irParaFase(faseAtual - 1));
btnEspiar.addEventListener('click', espiarCartas);

btnSom.addEventListener('click', () => {
  somAtivo = !somAtivo;
  btnSom.textContent = somAtivo ? '🔊' : '🔇';
  btnSom.title = somAtivo ? 'Silenciar efeitos sonoros' : 'Ativar efeitos sonoros';
});

elNivel.addEventListener('change', () => {
  totalPares = Number(elNivel.value);
  carregarFaseDoNivel();
  iniciarJogo();
});

elFiltro.addEventListener('change', () => {
  catalogoAtual = elFiltro.value;
  carregarFaseDoNivel();
  iniciarJogo();
});

// Inicialização
totalPares = Number(elNivel.value);
catalogoAtual = elFiltro.value;
carregarFaseDoNivel();
iniciarJogo();

// === NAVEGAÇÃO HOME (LOBBY) <-> ARENA DE JOGO ===
(function configurarHome() {
  const btnEntrar = document.getElementById('btn-entrar-jogo');
  const btnVoltar = document.getElementById('btn-voltar-home');
  const homeCat = document.getElementById('home-catalogo');
  const homeNiv = document.getElementById('home-nivel');
  const homeBadge = document.getElementById('home-badge-cores');

  if (homeBadge && typeof CATALOGO_UNIFICADO !== 'undefined') {
    homeBadge.textContent = `${CATALOGO_UNIFICADO.length} cores oficiais`;
  }

  if (btnEntrar) {
    btnEntrar.addEventListener('click', () => {
      if (homeCat) elFiltro.value = homeCat.value;
      if (homeNiv) elNivel.value = homeNiv.value;
      catalogoAtual = elFiltro.value;
      totalPares = Number(elNivel.value);
      carregarFaseDoNivel();
      document.body.classList.remove('na-home');
      document.body.classList.add('em-jogo');
      iniciarJogo();
    });
  }

  if (btnVoltar) {
    btnVoltar.addEventListener('click', () => {
      pararCronometro();
      if (homeCat) homeCat.value = elFiltro.value;
      if (homeNiv) homeNiv.value = elNivel.value;
      document.body.classList.remove('em-jogo');
      document.body.classList.add('na-home');
    });
  }
})();

