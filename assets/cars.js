/* =====================================================================
   VIATURAS — único ficheiro a editar para atualizar o stock.
   Para adicionar um carro: copiar um bloco, mudar o "id" (sem espaços)
   e preencher o que se souber. Campos em falta não aparecem no site.
   Fotos: pôr os ficheiros em assets/cars/<id>/ e listar aqui em "photos".
   ===================================================================== */
window.CARS = [
  {
    id: 'mercedes-a250e', brand: 'Mercedes-Benz', model: 'A 250 e', version: 'AMG Line',
    price: '28 800 €', tag: 'Híbrido',
    year: 'Out. 2022', km: '98 000', fuel: 'Híbrido Plug-In Gasolina', fuelShort: 'Híbrido',
    power: '161 Cv', cc: '1332 Cc', gear: 'Automática de 8 velocidades', gearShort: 'Automática',
    seats: 5, doors: 5, segment: 'Utilitário', paint: 'Preto', condition: 'Como novo', warranty: 'Sim',
    wltp: '65 km', stand: 'Vila Franca de Xira', toll: 'Classe 1', key2: 'Sim',
    equipment: {
      'Segurança & Desempenho': ['ABS', 'Airbag de Passageiros', 'Airbag do Condutor', 'Airbags Laterais', 'Alarme', 'Fecho Autom. das Portas em Andamento', 'Fecho Central', 'ISOFIX', 'Sensor de estacionamento traseiro', 'Sensores de Chuva', 'Sensores de Luzes'],
      'Equipamento Interior': ['Bancos Desportivos', 'Volante Em Pele']
    },
    photos: ['assets/mercedes.webp']
  },
  {
    id: 'bmw-116d', brand: 'BMW', model: '116 D', version: 'EfficientDynamics',
    price: '19 800 €', tag: 'Destaque',
    year: 'Ago. 2019', km: '142 000', fuel: 'Gasóleo', fuelShort: 'Gasóleo',
    power: '116 Cv', gear: 'Manual de 6 velocidades', gearShort: 'Manual', seats: 5,
    photos: []
  },
  {
    id: 'bmw-216-active-tourer', brand: 'BMW', model: '216 Active Tourer', version: 'd Line Sport',
    price: '10 800 €',
    year: 'Set. 2016', km: '199 900', fuel: 'Gasóleo', fuelShort: 'Gasóleo',
    power: '116 Cv', gear: 'Manual de 6 velocidades', gearShort: 'Manual', seats: 5,
    photos: []
  },
  {
    id: 'jaguar-f-pace', brand: 'Jaguar', model: 'F-Pace', version: '2.0 i4D R-Sport AWD Aut.',
    price: '23 900 €',
    year: 'Abr. 2017', km: '144 000', fuel: 'Gasóleo', fuelShort: 'Gasóleo',
    power: '180 Cv', gear: 'Automática de 8 velocidades', gearShort: 'Automática', seats: 5,
    photos: []
  },
  {
    id: 'jaguar-xe', brand: 'Jaguar', model: 'XE', version: 'R-Sport',
    price: '22 500 €',
    year: 'Mai. 2017', km: '138 000', fuel: 'Gasóleo', fuelShort: 'Gasóleo',
    power: '180 Cv', gear: 'Automática de 8 velocidades', gearShort: 'Automática', seats: 5,
    photos: []
  },
  {
    id: 'peugeot-2008', brand: 'Peugeot', model: '2008', version: '1.2 PureTech Active Pack',
    price: '18 900 €',
    year: 'Abr. 2023', km: '60 000', fuel: 'Gasolina', fuelShort: 'Gasolina',
    photos: []
  }
];

/* cartão da viatura (usado na página inicial e em "outras viaturas") */
window.carCard = function (c) {
  const name = c.brand + ' ' + c.model + (c.version ? ' ' + c.version : '');
  const mark = c.brand === 'Mercedes-Benz' ? 'Mercedes' : c.brand;
  const pic = c.photos && c.photos.length
    ? '<img class="photo" src="' + c.photos[0] + '" alt="' + name + '" loading="lazy">'
    : '<span class="mark" aria-hidden="true">' + mark + '</span><span class="ph">Foto em breve</span>';
  const specs = [c.year, c.km && c.km + ' km', c.fuelShort, c.gearShort].filter(Boolean).map(t => '<span>' + t + '</span>').join('');
  return '<article class="card reveal" data-fuel="' + (c.fuelShort || '') + '"><div class="pic">' + (c.tag ? '<span class="tag">' + c.tag + '</span>' : '') + pic +
    '</div><div class="info"><h3><a class="stretch" href="carro.html?id=' + c.id + '" aria-label="Ver ' + name + '">' + name + '</a></h3><div class="specs">' + specs +
    '</div><div class="price-row"><span class="price">' + c.price + '</span><span class="arrow"><svg><use href="#arr"/></svg></span></div></div></article>';
};
