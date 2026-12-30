import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, CarFront, Check, ChevronDown, Clock3, Globe2, HeartHandshake, Luggage, Mail, MapPin, Menu, MessageCircle, Navigation, Package, Phone, Plane, Route, Users, X } from 'lucide-react';
import './TaxiComasWebOficial.css';

type Lang = 'ca'|'es'|'en';
const phones = ['629 32 96 40','647 86 35 85'];
const digits = ['34629329640','34647863585'];
const location = 'https://www.google.com/maps/search/?api=1&query=Pla%C3%A7a+de+l%27Estaci%C3%B3+Sant+Pol+de+Mar+Barcelona';
const mail = 'taxisp@hotmail.es';
const imagePaths = { logo:'./assets/logo-original.png', hero:'./assets/taxi-costa-maresme.webp', history:'./assets/taxi-historia.jpg' };
const text = {
 ca:{
  skip:'Ves al contingut', top:'Taxi oficial de Sant Pol de Mar', hours:'24 h · 365 dies', services:'Serveis', fleet:'Vehicles', story:'Nosaltres', contact:'Contacte', book:'Demana un taxi', menu:'Menú', language:'Idioma',
  heroLabel:'TAXI COMAS · SANT POL DE MAR', heroLine1:'On vulguis anar,', heroLine2:'hi anem amb tu.', heroBody:'El teu taxi de confiança al Maresme. Des d’un trajecte pel poble fins a l’aeroport o qualsevol punt d’Espanya.', call:'Truca ara', wa:'Reserva per WhatsApp', caption:'Imatge il·lustrativa', heroLocation:'Parada a la plaça de l’Estació',
  trust:[['24 hores','Cada dia de l’any'],['Des de 1979','Una empresa familiar'],['A la teva mida','Serveis locals i de llarga distància']],
  serviceLabel:'ELS NOSTRES SERVEIS', serviceTitle:'Un taxi per a cada trajecte.', serviceBody:'Sigui quin sigui el motiu del viatge, t’acompanyem amb un servei proper i personalitzat.',
  serviceCards:[['Aeroports i transfers','Recollides i trasllats a aeroports, ports i estacions. Organitza el teu viatge amb antelació.'],['Trajectes locals','Desplaçaments per Sant Pol de Mar, el Maresme i les poblacions de l’entorn.'],['Llarga distància','Viatges interurbans, regionals i nacionals a qualsevol punt d’Espanya.'],['Celebracions i esdeveniments','Trasllats per a casaments, festes, cerimònies i altres ocasions especials.'],['Acompanyaments','Desplaçaments amb espera a centres mèdics, comerços o altres llocs.'],['Encàrrecs urgents','Recollides i lliuraments porta a porta, també per a encàrrecs que no poden esperar.']],
  serviceLink:'Consulta el servei', coverage:'Ens movem amb tu pel Maresme i més enllà.', coverageBody:'Sant Pol de Mar, Calella, Canet, Arenys de Mar, Pineda, Santa Susanna, Malgrat, Sant Cebrià i altres destinacions.',
  airportLabel:'TRANSFERS', airportTitle:'El viatge comença abans de l’avió.', airportBody:'Reserva el teu trasllat d’anada o tornada a l’aeroport. Indica’ns el punt de recollida, l’hora, el nombre de persones i l’equipatge perquè puguem preparar el servei.',
  airportItems:['Aeroport de Barcelona-El Prat','Aeroport de Girona-Costa Brava','Ports, hotels i estacions'], airportCta:'Organitza el trasllat',
  fleetLabel:'ELS VEHICLES', fleetTitle:'Espai per al teu viatge.', fleetBody:'Consulta la disponibilitat dels vehicles i la capacitat més adequada per al teu trajecte.',
  fleet1:'Toyota Avensis SW', fleet1Text:'Turisme familiar amb maleter ampli i climatització.', fleet2:'Volkswagen Sharan', fleet2Text:'Monovolum de 7 places, amb tres files de seients.', fleetNote:'Indica el nombre de passatgers, l’equipatge i si necessites cadireta infantil quan facis la consulta.',
  historyLabel:'DES DE 1979', historyTitle:'Tres generacions.\nUn mateix compromís.', historyP1:'Taxi Comas va néixer l’any 1979 amb Daniel Comas Ferriol, coincidint amb la creació de la parada oficial de taxis de Sant Pol de Mar.', historyP2:'La tradició familiar ha continuat de pares a fills, amb una mateixa vocació: connectar Sant Pol amb el món i donar un servei de proximitat.', historyCaption:'Fotografia històrica de Taxi Comas · arxiu del negoci',
  bookLabel:'RESERVES I PRESSUPOSTOS', bookTitle:'Preparem el teu proper trajecte.', bookBody:'Explica’ns què necessites i t’atendrem personalment. També pots trucar-nos directament si el servei és urgent.', bookNote:'La consulta s’obre a WhatsApp. La reserva queda pendent de confirmació per Taxi Comas.', pickup:'Punt de recollida', destination:'Destinació', date:'Data (opcional)', time:'Hora (opcional)', people:'Passatgers (opcional)', choose:'Selecciona', pickupPlaceholder:'Ex.: Plaça de l’Estació, Sant Pol', destinationPlaceholder:'Ex.: Aeroport de Barcelona', send:'Enviar consulta per WhatsApp', requestTitle:'Hola, Taxi Comas! Voldria consultar un trajecte:', requestFinish:'Podeu confirmar-me la disponibilitat i el pressupost? Gràcies!', immediate:'Si necessites un taxi ara, truca’ns.',
  contactLabel:'CONTACTE', contactTitle:'Sempre a prop teu.', contactBody:'Atenció les 24 hores, tots els dies de l’any. Tria el canal que et sigui més còmode.', phoneLabel:'Telèfons i WhatsApp', emailLabel:'Correu electrònic', station:'Parada oficial', address:'Plaça de l’Estació, s/n · 08395 Sant Pol de Mar, Barcelona', map:'Com arribar', mapTitle:'Mapa de la parada de taxi de Sant Pol de Mar', rights:'Taxi Comas · Sant Pol de Mar', mobileCall:'Truca', mobileWa:'WhatsApp',
 },
 es:{
  skip:'Ir al contenido', top:'Taxi oficial de Sant Pol de Mar', hours:'24 h · 365 días', services:'Servicios', fleet:'Vehículos', story:'Nosotros', contact:'Contacto', book:'Pide un taxi', menu:'Menú', language:'Idioma',
  heroLabel:'TAXI COMAS · SANT POL DE MAR', heroLine1:'Donde quieras ir,', heroLine2:'vamos contigo.', heroBody:'Tu taxi de confianza en el Maresme. Desde un trayecto por el pueblo hasta el aeropuerto o cualquier punto de España.', call:'Llama ahora', wa:'Reserva por WhatsApp', caption:'Imagen ilustrativa', heroLocation:'Parada en la plaza de la Estación',
  trust:[['24 horas','Cada día del año'],['Desde 1979','Una empresa familiar'],['A tu medida','Servicios locales y de larga distancia']],
  serviceLabel:'NUESTROS SERVICIOS', serviceTitle:'Un taxi para cada trayecto.', serviceBody:'Sea cual sea el motivo del viaje, te acompañamos con un servicio cercano y personalizado.',
  serviceCards:[['Aeropuertos y transfers','Recogidas y traslados a aeropuertos, puertos y estaciones. Organiza tu viaje con antelación.'],['Trayectos locales','Desplazamientos por Sant Pol de Mar, el Maresme y poblaciones del entorno.'],['Larga distancia','Viajes interurbanos, regionales y nacionales a cualquier punto de España.'],['Celebraciones y eventos','Traslados para bodas, fiestas, ceremonias y otras ocasiones especiales.'],['Acompañamientos','Desplazamientos con espera a centros médicos, comercios u otros lugares.'],['Encargos urgentes','Recogidas y entregas puerta a puerta, también para encargos que no pueden esperar.']],
  serviceLink:'Consulta el servicio', coverage:'Nos movemos contigo por el Maresme y más allá.', coverageBody:'Sant Pol de Mar, Calella, Canet, Arenys de Mar, Pineda, Santa Susanna, Malgrat, Sant Cebrià y otros destinos.',
  airportLabel:'TRANSFERS', airportTitle:'El viaje empieza antes del avión.', airportBody:'Reserva tu traslado de ida o vuelta al aeropuerto. Indícanos el punto de recogida, la hora, el número de personas y el equipaje para que podamos preparar el servicio.',
  airportItems:['Aeropuerto de Barcelona-El Prat','Aeropuerto de Girona-Costa Brava','Puertos, hoteles y estaciones'], airportCta:'Organiza tu traslado',
  fleetLabel:'LOS VEHÍCULOS', fleetTitle:'Espacio para tu viaje.', fleetBody:'Consulta la disponibilidad de los vehículos y la capacidad más adecuada para tu trayecto.',
  fleet1:'Toyota Avensis SW', fleet1Text:'Turismo familiar con maletero amplio y climatización.', fleet2:'Volkswagen Sharan', fleet2Text:'Monovolumen de 7 plazas, con tres filas de asientos.', fleetNote:'Indica el número de pasajeros, el equipaje y si necesitas silla infantil al hacer la consulta.',
  historyLabel:'DESDE 1979', historyTitle:'Tres generaciones.\nUn mismo compromiso.', historyP1:'Taxi Comas nació en 1979 con Daniel Comas Ferriol, coincidiendo con la creación de la parada oficial de taxis de Sant Pol de Mar.', historyP2:'La tradición familiar ha continuado de padres a hijos, con una misma vocación: conectar Sant Pol con el mundo y ofrecer un servicio de proximidad.', historyCaption:'Fotografía histórica de Taxi Comas · archivo del negocio',
  bookLabel:'RESERVAS Y PRESUPUESTOS', bookTitle:'Preparamos tu próximo trayecto.', bookBody:'Cuéntanos qué necesitas y te atenderemos personalmente. También puedes llamarnos directamente si el servicio es urgente.', bookNote:'La consulta se abre en WhatsApp. La reserva queda pendiente de confirmación por Taxi Comas.', pickup:'Punto de recogida', destination:'Destino', date:'Fecha (opcional)', time:'Hora (opcional)', people:'Pasajeros (opcional)', choose:'Selecciona', pickupPlaceholder:'Ej.: Plaza de la Estación, Sant Pol', destinationPlaceholder:'Ej.: Aeropuerto de Barcelona', send:'Enviar consulta por WhatsApp', requestTitle:'¡Hola, Taxi Comas! Quisiera consultar un trayecto:', requestFinish:'¿Podéis confirmarme la disponibilidad y el presupuesto? ¡Gracias!', immediate:'Si necesitas un taxi ahora, llámanos.',
  contactLabel:'CONTACTO', contactTitle:'Siempre cerca de ti.', contactBody:'Atención las 24 horas, todos los días del año. Elige el canal que te resulte más cómodo.', phoneLabel:'Teléfonos y WhatsApp', emailLabel:'Correo electrónico', station:'Parada oficial', address:'Plaça de l’Estació, s/n · 08395 Sant Pol de Mar, Barcelona', map:'Cómo llegar', mapTitle:'Mapa de la parada de taxi de Sant Pol de Mar', rights:'Taxi Comas · Sant Pol de Mar', mobileCall:'Llama', mobileWa:'WhatsApp',
 },
 en:{
  skip:'Skip to content', top:'Official Sant Pol de Mar taxi', hours:'24 h · 365 days', services:'Services', fleet:'Vehicles', story:'About us', contact:'Contact', book:'Request a taxi', menu:'Menu', language:'Language',
  heroLabel:'TAXI COMAS · SANT POL DE MAR', heroLine1:'Wherever you go,', heroLine2:'we go with you.', heroBody:'Your local taxi in the Maresme. From a ride around town to the airport or anywhere in Spain.', call:'Call now', wa:'Book via WhatsApp', caption:'Illustrative image', heroLocation:'Taxi stand at the train station square',
  trust:[['24 hours','Every day of the year'],['Since 1979','A family business'],['Tailored to you','Local and long-distance journeys']],
  serviceLabel:'OUR SERVICES', serviceTitle:'A taxi for every journey.', serviceBody:'Whatever the reason for your trip, we offer a friendly, personalised service.',
  serviceCards:[['Airport transfers','Pickups and drop-offs at airports, ports and stations. Plan your journey in advance.'],['Local journeys','Travel around Sant Pol de Mar, the Maresme and neighbouring towns.'],['Long distance','Intercity, regional and national journeys anywhere in Spain.'],['Celebrations and events','Transport for weddings, parties, ceremonies and other special occasions.'],['Accompanied trips','Journeys with waiting time at medical centres, shops or other locations.'],['Urgent deliveries','Door-to-door pickups and deliveries, including urgent errands.']],
  serviceLink:'Enquire about this service', coverage:'Across the Maresme and beyond.', coverageBody:'Sant Pol de Mar, Calella, Canet, Arenys de Mar, Pineda, Santa Susanna, Malgrat, Sant Cebrià and other destinations.',
  airportLabel:'TRANSFERS', airportTitle:'Your journey starts before the flight.', airportBody:'Arrange your airport pickup or drop-off. Tell us the pickup point, time, passenger count and luggage so we can prepare your journey.',
  airportItems:['Barcelona-El Prat Airport','Girona-Costa Brava Airport','Ports, hotels and stations'], airportCta:'Arrange your transfer',
  fleetLabel:'OUR VEHICLES', fleetTitle:'Room for your journey.', fleetBody:'Ask about vehicle availability and the most suitable capacity for your journey.',
  fleet1:'Toyota Avensis SW', fleet1Text:'Estate car with a spacious boot and air conditioning.', fleet2:'Volkswagen Sharan', fleet2Text:'Seven-seat MPV with three rows of seats.', fleetNote:'Tell us how many passengers and bags you have, and whether you need a child seat.',
  historyLabel:'SINCE 1979', historyTitle:'Three generations.\nOne commitment.', historyP1:'Taxi Comas began in 1979 with Daniel Comas Ferriol, when the official taxi stand in Sant Pol de Mar was established.', historyP2:'The family tradition has passed from generation to generation, with the same purpose: connecting Sant Pol to the world and providing a friendly local service.', historyCaption:'Historic Taxi Comas photograph · business archive',
  bookLabel:'BOOKINGS & QUOTES', bookTitle:'Let’s plan your next journey.', bookBody:'Tell us what you need and we’ll assist you personally. If you need a taxi urgently, you can call us directly.', bookNote:'Your enquiry opens in WhatsApp. A booking is subject to confirmation by Taxi Comas.', pickup:'Pickup point', destination:'Destination', date:'Date (optional)', time:'Time (optional)', people:'Passengers (optional)', choose:'Select', pickupPlaceholder:'e.g. Sant Pol train station', destinationPlaceholder:'e.g. Barcelona Airport', send:'Send enquiry via WhatsApp', requestTitle:'Hello Taxi Comas! I would like to enquire about a journey:', requestFinish:'Could you confirm availability and provide a quote? Thank you!', immediate:'Need a taxi now? Give us a call.',
  contactLabel:'CONTACT', contactTitle:'Always close by.', contactBody:'Available 24 hours a day, every day of the year. Choose the most convenient way to contact us.', phoneLabel:'Phone & WhatsApp', emailLabel:'Email', station:'Official taxi stand', address:'Plaça de l’Estació, s/n · 08395 Sant Pol de Mar, Barcelona', map:'Get directions', mapTitle:'Map of the Sant Pol de Mar taxi stand', rights:'Taxi Comas · Sant Pol de Mar', mobileCall:'Call', mobileWa:'WhatsApp',
 }
};
const serviceIcons = [Plane,MapPin,Route,CalendarDays,HeartHandshake,Package];
const trustIcons = [Clock3,HeartHandshake,Route];
const callHref = (i=0) => 'tel:+'+digits[i];
const waHref = (i=0,message='') => 'https://wa.me/'+digits[i]+(message?'?text='+encodeURIComponent(message):'');
const external = {target:'_blank',rel:'noopener noreferrer'};
function Logo(){return <span className="tc-brand-lockup"><span className="tc-logo-mark"><img src={imagePaths.logo} alt="" width="150" height="150"/></span><span className="tc-wordmark">TAXI<span>COMAS</span><small>SANT POL DE MAR</small></span></span>}

export const TaxiComasWebOficial = () => {
 const [lang,setLang] = useState<Lang>('ca');
 const [open,setOpen] = useState(false);
 const [pickup,setPickup] = useState('');
 const [destination,setDestination] = useState('');
 const [date,setDate] = useState('');
 const [time,setTime] = useState('');
 const [people,setPeople] = useState('');
 const t = text[lang];
 useEffect(()=>{try{const saved=localStorage.getItem('taxi-comas-language');if(saved==='ca'||saved==='es'||saved==='en')setLang(saved)}catch{}},[]);
 useEffect(()=>{document.documentElement.lang=lang;document.title=lang==='ca'?'Taxi Comas | Taxi a Sant Pol de Mar 24 h':lang==='es'?'Taxi Comas | Taxi en Sant Pol de Mar 24 h':'Taxi Comas | 24h Taxi in Sant Pol de Mar';},[lang]);
 useEffect(()=>{if(!open)return;const fn=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',fn);return()=>window.removeEventListener('keydown',fn)},[open]);
 const changeLang=(l:Lang)=>{setLang(l);try{localStorage.setItem('taxi-comas-language',l)}catch{};setOpen(false)};
 const langButtons = (className='') => <div className={'tc-languages '+className} aria-label={t.language}>{(['ca','es','en'] as Lang[]).map(l=><button type="button" key={l} aria-label={{ca:'Català',es:'Español',en:'English'}[l]} aria-pressed={lang===l} onClick={()=>changeLang(l)}>{l.toUpperCase()}</button>)}</div>;
 const nav = [[t.services,'#serveis'],[t.fleet,'#vehicles'],[t.story,'#historia'],[t.contact,'#contacte']];
 const sendInquiry=(e:React.FormEvent<HTMLFormElement>)=>{e.preventDefault();const lines=[t.requestTitle,'',t.pickup+': '+pickup.trim(),t.destination+': '+destination.trim(),...(date?[t.date.replace(' (opcional)','').replace(' (optional)','')+': '+date]:[]),...(time?[t.time.replace(' (opcional)','').replace(' (optional)','')+': '+time]:[]),...(people?[t.people.replace(' (opcional)','').replace(' (optional)','')+': '+people]:[]),'',t.requestFinish];window.open(waHref(0,lines.join('\n')),'_blank','noopener,noreferrer')};
 return <div className="tc-site" id="inici">
  <a className="tc-skip" href="#contingut">{t.skip}</a>
  <div className="tc-top"><div className="tc-wrap tc-top-inner"><span><MapPin size={14}/>{t.top}</span><div><span className="tc-top-hours"><span className="tc-status"/>{t.hours}</span><a href={callHref()}><Phone size={13}/>{phones[0]}</a><a href={callHref(1)}>{phones[1]}</a></div></div></div>
  <header className="tc-header">
   <nav className="tc-wrap tc-navigation" aria-label={t.menu}>
    <a className="tc-brand" href="#inici" aria-label="Taxi Comas"><Logo/></a>
    <div className="tc-nav-links">{nav.map(([title,url])=><a href={url} key={url}>{title}</a>)}</div>
    <div className="tc-nav-actions">{langButtons()}<a className="tc-button tc-button-small tc-button-dark" href="#reserva">{t.book}<ArrowUpRight size={17}/></a><button type="button" className="tc-menu-btn" aria-expanded={open} aria-controls="tc-mobile-nav" aria-label={t.menu} onClick={()=>setOpen(!open)}>{open?<X size={25}/>:<Menu size={25}/>}</button></div>
    {open&&<div id="tc-mobile-nav" className="tc-mobile-menu">{nav.map(([title,url])=><a href={url} key={url} onClick={()=>setOpen(false)}>{title}<ArrowRight size={17}/></a>)}{langButtons()}<a className="tc-button tc-button-gold" href="#reserva" onClick={()=>setOpen(false)}>{t.book}<ArrowUpRight size={17}/></a></div>}
   </nav>
  </header>
  <main id="contingut">
   <section className="tc-hero" aria-labelledby="tc-hero-title">
    <div className="tc-hero-content"><div className="tc-hero-copy">
     <p className="tc-kicker tc-hero-kicker"><span/>{t.heroLabel}</p>
     <h1 id="tc-hero-title">{t.heroLine1}<br/><em>{t.heroLine2}</em></h1>
     <p className="tc-hero-body">{t.heroBody}</p>
     <div className="tc-hero-buttons"><a className="tc-button tc-button-gold" href={callHref()}><Phone size={19}/>{t.call}<ArrowUpRight size={17}/></a><a className="tc-button tc-button-light" href={waHref()} {...external}><MessageCircle size={20}/>{t.wa}<ArrowRight size={17}/></a></div>
     <a className="tc-hero-location" href="#contacte"><MapPin size={17}/>{t.heroLocation}</a>
    </div></div>
    <figure className="tc-hero-visual"><img src={imagePaths.hero} alt={t.caption} width="1536" height="1024" fetchPriority="high"/><figcaption>{t.caption}</figcaption></figure>
   </section>
   <div className="tc-proof"><div className="tc-wrap tc-proof-grid">{t.trust.map(([title,desc],i)=>{const Icon=trustIcons[i];return <div className="tc-proof-item" key={title}><span className="tc-proof-icon"><Icon size={22} strokeWidth={1.7}/></span><div><strong>{title}</strong><span>{desc}</span></div></div>})}</div></div>
   <section className="tc-section tc-services tc-wrap" id="serveis">
    <div className="tc-section-head"><div><p className="tc-kicker">{t.serviceLabel}</p><h2>{t.serviceTitle}</h2></div><p>{t.serviceBody}</p></div>
    <div className="tc-service-grid">{t.serviceCards.map(([title,desc],i)=>{const Icon=serviceIcons[i];return <article className="tc-service-card" key={i}><div className="tc-card-icon"><Icon size={26} strokeWidth={1.65}/></div><h3>{title}</h3><p>{desc}</p><a className="tc-card-link" href={i===0?'#aeroports':'#reserva'}>{t.serviceLink}<ArrowUpRight size={16}/></a></article>})}</div>
    <div className="tc-coverage"><Navigation size={24} strokeWidth={1.5}/><div><strong>{t.coverage}</strong><p>{t.coverageBody}</p></div><a href="#contacte" className="tc-icon-link" aria-label={t.contact}><ArrowRight size={23}/></a></div>
   </section>
   <section className="tc-transfer" id="aeroports"><div className="tc-wrap tc-transfer-grid">
    <div><p className="tc-kicker tc-kicker-gold">{t.airportLabel}</p><h2>{t.airportTitle}</h2><p>{t.airportBody}</p><a className="tc-button tc-button-gold" href="#reserva">{t.airportCta}<ArrowUpRight size={19}/></a></div>
    <div className="tc-transfer-destinations"><div className="tc-transfer-top"><Plane size={32} strokeWidth={1.5}/><span>BCN / GRO</span></div>{t.airportItems.map((item,i)=><div className="tc-transfer-row" key={item}><span className="tc-dot"/><span>{item}</span>{i===2?<Luggage size={21}/>:<ArrowUpRight size={20}/>}</div>)}</div>
   </div></section>
   <section className="tc-section tc-wrap tc-fleet" id="vehicles"><div className="tc-section-head"><div><p className="tc-kicker">{t.fleetLabel}</p><h2>{t.fleetTitle}</h2></div><p>{t.fleetBody}</p></div><div className="tc-fleet-grid">
    <article><span className="tc-fleet-icon"><CarFront size={35} strokeWidth={1.35}/></span><div><h3>{t.fleet1}</h3><p>{t.fleet1Text}</p></div><a href="#reserva" className="tc-icon-link" aria-label={t.book+' — '+t.fleet1}><ArrowUpRight size={23}/></a></article>
    <article><span className="tc-fleet-icon"><Users size={35} strokeWidth={1.35}/></span><div><h3>{t.fleet2}</h3><p>{t.fleet2Text}</p></div><a href="#reserva" className="tc-icon-link" aria-label={t.book+' — '+t.fleet2}><ArrowUpRight size={23}/></a></article>
   </div><p className="tc-fleet-note"><Luggage size={18}/>{t.fleetNote}</p></section>
   <section className="tc-history" id="historia"><div className="tc-wrap tc-history-grid"><figure><img src={imagePaths.history} width="474" height="381" alt={t.historyCaption} loading="lazy"/><figcaption>{t.historyCaption}</figcaption></figure><div><p className="tc-kicker">{t.historyLabel}</p><h2>{t.historyTitle.split('\n').map((line,i)=><React.Fragment key={line}>{i>0&&<br/>}{line}</React.Fragment>)}</h2><p>{t.historyP1}</p><p>{t.historyP2}</p><a className="tc-text-link" href="#contacte">{t.contact}<ArrowUpRight size={18}/></a></div></div></section>
   <section className="tc-book-section" id="reserva"><div className="tc-wrap tc-book-grid"><div className="tc-book-copy"><p className="tc-kicker tc-kicker-gold">{t.bookLabel}</p><h2>{t.bookTitle}</h2><p>{t.bookBody}</p><div className="tc-book-call"><Phone size={26}/><div><span>{t.immediate}</span><a href={callHref()}>{phones[0]}</a><a href={callHref(1)}>{phones[1]}</a></div></div></div>
    <form className="tc-form" onSubmit={sendInquiry}>
      <div className="tc-form-points"><label><span><MapPin size={17}/>{t.pickup}</span><input required value={pickup} onChange={e=>setPickup(e.target.value)} placeholder={t.pickupPlaceholder} autoComplete="off" maxLength={200}/></label>
       <label><span><Navigation size={17}/>{t.destination}</span><input required value={destination} onChange={e=>setDestination(e.target.value)} placeholder={t.destinationPlaceholder} autoComplete="off" maxLength={200}/></label></div>
      <div className="tc-form-row"><label><span><CalendarDays size={16}/>{t.date}</span><input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label><label><span><Clock3 size={16}/>{t.time}</span><input type="time" value={time} onChange={e=>setTime(e.target.value)}/></label></div>
      <label><span><Users size={17}/>{t.people}</span><select value={people} onChange={e=>setPeople(e.target.value)}><option value="">{t.choose}</option>{['1','2','3','4','5','6','7+'].map(n=><option key={n}>{n}</option>)}</select></label>
      <button className="tc-button tc-button-gold tc-submit" type="submit"><MessageCircle size={20}/>{t.send}<ArrowUpRight size={19}/></button><p className="tc-form-note">{t.bookNote}</p>
    </form>
   </div></section>
   <section className="tc-section tc-wrap tc-contact" id="contacte"><div className="tc-section-head"><div><p className="tc-kicker">{t.contactLabel}</p><h2>{t.contactTitle}</h2></div><p>{t.contactBody}</p></div>
   <div className="tc-contact-grid"><div className="tc-contact-info">
    <div className="tc-contact-row"><Phone size={23}/><div><h3>{t.phoneLabel}</h3>{phones.map((p,i)=><div className="tc-phone-line" key={p}><a href={callHref(i)}>{p}</a><a href={waHref(i)} {...external} aria-label={'WhatsApp '+p}><MessageCircle size={19}/> WhatsApp <ArrowUpRight size={14}/></a></div>)}</div></div>
    <div className="tc-contact-row"><Mail size={23}/><div><h3>{t.emailLabel}</h3><a href={'mailto:'+mail}>{mail}</a></div></div>
    <div className="tc-contact-row"><MapPin size={23}/><div><h3>{t.station}</h3><p>{t.address}</p><a className="tc-text-link" href={location} {...external}>{t.map}<ArrowUpRight size={16}/></a></div></div>
    <div className="tc-contact-row"><Clock3 size={23}/><div><h3>{t.hours}</h3><p>{t.trust[0][1]}</p></div></div>
   </div><div className="tc-map"><iframe title={t.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Pla%C3%A7a%20de%20l%27Estaci%C3%B3%20Sant%20Pol%20de%20Mar%20Barcelona&z=16&output=embed"/><a className="tc-map-link" href={location} {...external}><MapPin size={18}/><span>Sant Pol de Mar</span><span>{t.map}</span><ArrowUpRight size={18}/></a></div></div></section>
  </main>
  <footer className="tc-footer"><div className="tc-wrap tc-footer-main"><a href="#inici"><Logo/></a><div className="tc-footer-links">{nav.map(([title,url])=><a href={url} key={url}>{title}</a>)}</div><div className="tc-footer-contact"><a href={callHref()}>{phones[0]}</a><a href={callHref(1)}>{phones[1]}</a></div></div><div className="tc-wrap tc-footer-bottom"><span>© {new Date().getFullYear()} {t.rights}</span><span>{t.hours}</span>{langButtons()}</div></footer>
  <div className="tc-mobile-actions"><a href={callHref()}><Phone size={20}/>{t.mobileCall}</a><a href={waHref()} {...external}><MessageCircle size={20}/>{t.mobileWa}</a></div>
 </div>
};
