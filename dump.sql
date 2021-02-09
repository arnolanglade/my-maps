--
-- PostgreSQL database dump
--

-- Dumped from database version 11.9 (Debian 11.9-1.pgdg90+1)
-- Dumped by pg_dump version 11.9 (Debian 11.9-1.pgdg90+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: uuid-ossp; Type: EXTENSION; Schema: -; Owner: 
--

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA public;


--
-- Name: EXTENSION "uuid-ossp"; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION "uuid-ossp" IS 'generate universally unique identifiers (UUIDs)';


SET default_tablespace = '';

SET default_with_oids = false;

--
-- Name: account; Type: TABLE; Schema: public; Owner: my-maps
--

CREATE TABLE public.account (
    "accountId" uuid NOT NULL,
    username character varying(100),
    email character varying(100),
    password character varying(60),
    "renewalPasswordToken" uuid
);


ALTER TABLE public.account OWNER TO "my-maps";

--
-- Name: cartographer; Type: TABLE; Schema: public; Owner: my-maps
--

CREATE TABLE public.cartographer (
    username character varying(100) NOT NULL,
    email character varying(100)
);


ALTER TABLE public.cartographer OWNER TO "my-maps";

--
-- Name: category; Type: TABLE; Schema: public; Owner: my-maps
--

CREATE TABLE public.category (
    code character varying(100) NOT NULL
);


ALTER TABLE public.category OWNER TO "my-maps";

--
-- Name: doctrine_migration_versions; Type: TABLE; Schema: public; Owner: my-maps
--

CREATE TABLE public.doctrine_migration_versions (
    version character varying(191) NOT NULL,
    executed_at timestamp(0) without time zone DEFAULT NULL::timestamp without time zone,
    execution_time integer
);


ALTER TABLE public.doctrine_migration_versions OWNER TO "my-maps";

--
-- Name: map; Type: TABLE; Schema: public; Owner: my-maps
--

CREATE TABLE public.map (
    "mapId" uuid NOT NULL,
    name character varying(255),
    cartographer character varying(100),
    description text,
    markers jsonb
);


ALTER TABLE public.map OWNER TO "my-maps";

--
-- Name: marker; Type: TABLE; Schema: public; Owner: my-maps
--

CREATE TABLE public.marker (
    "mapId" uuid NOT NULL,
    icon character varying(100),
    latitude double precision,
    longitude double precision,
    name character varying(255),
    address character varying(255),
    categories character varying[],
    "mapboxId" text,
    "markerId" uuid DEFAULT public.uuid_generate_v4() NOT NULL
);


ALTER TABLE public.marker OWNER TO "my-maps";

--
-- Data for Name: account; Type: TABLE DATA; Schema: public; Owner: my-maps
--

COPY public.account ("accountId", username, email, password, "renewalPasswordToken") FROM stdin;
c58e46cf-af6d-4924-b554-9c8dc22dc764	arn0	arnaud.langlade@gmail.com	$2y$10$MRgSHAES2kcYAMVpkqrcGOF4eM1s65kNtL.mQ7gyVKmJRUzi1cXE2	\N
\.


--
-- Data for Name: cartographer; Type: TABLE DATA; Schema: public; Owner: my-maps
--

COPY public.cartographer (username, email) FROM stdin;
arn0	arnaud.langlade@gmail.com
\.


--
-- Data for Name: category; Type: TABLE DATA; Schema: public; Owner: my-maps
--

COPY public.category (code) FROM stdin;
monument
landmark
historic
historic-site
bar
restaurant
garden
tech-startup
office
industry
building
home
beer
kebab
pub
alcohol
liquor
beer-bar
biergarten
brewery
french-restaurant
french-food
fountain
attraction
music
confectionery
confection
sweets
candy-store
candy
candies
chocolatier
chocolate
craft
shop
concert-hall
theatre
food-court
fast-food
cross
theme-park-ride-attraction
theme-park
ride
tourism
sports-bar
sports
cocktail-bar
cocktail
italian-restaurant
italian-food
bakery
wine-bar
wine
tapas
tapas-restaurant
spanish-restaurant
spanish-food
park
picnic-site
farmers-market
farmers
market
leisure
irish-pub
theater
show-venue
concert
bistro
event-space
events-venue
skating-rink
skate
sports-centre
sport
skateboard
gardener
gastropub
art-gallery
art-galleries
galleries
painting
art
gallery
nightclub
club
night-club
disco
food
coffee
cafe
church
christian
place-of-worship
rock-nightclub
gaming
bowling
bowl
bowling-alley
soccer-stadium
american-football
greek-restaurant
greek-food
science-museum
science
museum
botanical-garden
botanical
conference-center
swiss-restaurant
swiss-food
eastern-european-restaurant
eastern-european
eastern
business
service
sushi-restaurant
sushi
japanese-restaurant
japanese-food
port
ferry
man-made
tea-house
pizza-parlor
history
pizza
steak
indian-food
tea
amusement-park
sandwich
religious-christian
steakhouse
history-museum
historical
indian-restaurant
\.


--
-- Data for Name: doctrine_migration_versions; Type: TABLE DATA; Schema: public; Owner: my-maps
--

COPY public.doctrine_migration_versions (version, executed_at, execution_time) FROM stdin;
MyMaps\\Infrastructure\\Application\\Migrations\\Version20201108121023	2020-11-28 10:23:20	85
MyMaps\\Infrastructure\\Application\\Migrations\\Version20201114140403	2020-11-28 10:23:20	1
MyMaps\\Infrastructure\\Application\\Migrations\\Version20201120180155	2020-11-28 10:23:20	5
MyMaps\\Infrastructure\\Application\\Migrations\\Version20201120231819	2020-11-28 10:23:20	3
MyMaps\\Infrastructure\\Application\\Migrations\\Version20201121152621	2020-11-28 10:23:20	0
MyMaps\\Infrastructure\\Application\\Migrations\\Version20201201122551	2020-12-06 22:47:46	133
MyMaps\\Infrastructure\\Application\\Migrations\\Version20201229105903	2021-01-05 19:46:46	97
MyMaps\\Infrastructure\\Application\\Migrations\\Version20201229174611	2021-01-05 19:46:46	66
MyMaps\\Infrastructure\\Application\\Migrations\\Version20210114185226	2021-01-15 13:27:10	165
MyMaps\\Infrastructure\\Application\\Migrations\\Version20210121112629	2021-01-21 23:28:46	71
MyMaps\\Infrastructure\\Application\\Migrations\\Version20210122010300	2021-01-22 01:16:14	19
MyMaps\\Infrastructure\\Application\\Migrations\\Version20210122161003	2021-01-22 17:48:13	200
MyMaps\\Infrastructure\\Application\\Migrations\\Version20210125121349	2021-01-25 13:46:31	64
\.


--
-- Data for Name: map; Type: TABLE DATA; Schema: public; Owner: my-maps
--

COPY public.map ("mapId", name, cartographer, description, markers) FROM stdin;
b7240ce1-260b-4dbb-b70d-161f246ba8dd	Mes voyages	arn0	Tous les endroits où je suis allé.	\N
fe930ee0-272f-4430-966f-61d4ae25bde8	Nantes	arn0	De 2016 à maintenant	\N
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	Bordeaux	arn0	De 2010 à 2016	\N
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	Pau	arn0	De 2005 à 2010	\N
\.


--
-- Data for Name: marker; Type: TABLE DATA; Schema: public; Owner: my-maps
--

COPY public.marker ("mapId", icon, latitude, longitude, name, address, categories, "mapboxId", "markerId") FROM stdin;
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8413282362620009	-0.572827628921069976	Café Brun	Café Brun, 45 rue Saint-Rémi, Bordeaux, Gironde 33000, France	{bar,pub,alcohol,liquor,beer}	poi.850403553974	8848f69f-6f0d-493e-abb3-7f6a354eb3b7
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	17.0058299999999996	99.8263900000000035	Sukhothai	Sukhothai, Thaïlande	{}	region.9765063748982040	02119472-8f39-4c0c-9cf7-eeb51b8e4d49
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	-7.8013899999999996	110.364440000000002	Yogyakarta	Yogyakarta, Territoire spécial de Yogyakarta, Indonésie	{}	place.5236806902217090	85c1bf92-9267-4ca5-bba8-85552c304f2e
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	42.3605000000000018	-71.0596000000000032	Boston	Boston, Massachusetts, États-Unis	{}	place.9391334652012190	fafce075-bb2d-42e6-9f21-0b9510edf146
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	45.5088000000000008	-73.554000000000002	Montréal	Montréal, Québec, Canada	{}	place.11970452355149290	d0557584-e139-4828-984d-f9c88d18c575
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	46.8256999999999977	-71.2348999999999961	Québec	Québec, Québec, Canada	{}	place.12428318663484950	9b2a7e88-ab42-4433-be4e-aab3911134a1
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	48.1432000000000002	-69.7198999999999955	Tadoussac	Tadoussac, Québec, Canada	{}	place.8797754593354290	c91c755e-32d6-4950-b0b1-f4d8ae1ef450
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	48.2351000000000028	-70.2010999999999967	L'Anse-Saint-Jean	L'Anse-Saint-Jean, Québec, Canada	{}	place.10940545317845710	62655cb5-7469-4c0c-a820-29081e540b3e
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	48.5486999999999966	-71.6512000000000029	Alma	Alma, Québec, Canada	{}	place.9756652805655580	0cef689e-56b2-4bb2-8533-503189b41b56
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	17.7432288665139986	-88.0249982234089998	Caye Caulker Village	Caye Caulker Village, Belize City, Belize	{}	place.6818330289633370	8518e7aa-29ec-400c-8c96-658509bb4838
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	41.3825000000000003	2.1769400000000001	Barcelone	Barcelone, province de Barcelone, Espagne	{}	place.8188885146167790	fcf19017-d765-4326-afd9-ff5b6ff69582
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	48.5733299999999986	7.75222000000000033	Strasbourg	Strasbourg, Bas-Rhin, France	{}	place.12439838097784330	16ddb16d-81fc-4bc5-996c-32915a9c89bb
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	48.5839599999999976	7.82368000000000041	Kehl	Kehl, Bade-Wurtemberg, Allemagne	{}	place.14804527330902140	8a73ebdb-b4c8-4200-bc3a-416cdec8195a
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	24.4747999999999983	54.3706000000000031	Abou Dabi	Abou Dabi, Abou Dabi, Émirats arabes unis	{}	place.7853800824275490	4b48b1f8-d4ce-40b6-a9b4-6a7dcd8c19e3
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	26.0224069941870013	50.5596439032489968	Bahreïn	Bahreïn	{}	country.12109505552181560	cc2e4040-2952-4c60-8709-2b55813ce1ab
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	38.9088899999999995	1.43277999999999994	Ibiza	Ibiza, Îles Baléares, Espagne	{}	place.14797913506181400	95e85b32-9bdd-4f9d-9b2b-e2ecd559362d
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	44.8377800000000022	-0.579439999999999955	Bordeaux	Bordeaux, Gironde, France	{home}	place.7230196621811150	01736048-034a-41c5-b166-5c9063031699
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	43.2999999999999972	-0.369999999999999996	Pau	64000, Pau, Pyrénées-Atlantiques, France	{home}	postcode.18690044125652750	014850dd-b6d8-4e90-baa7-f6335b134ec3
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	48.856580000000001	2.35183000000000009	Paris	Paris, France	{}	place.14749210607497330	2a76ce9a-79d8-4a26-9684-9ee0de7903bf
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	47.2172199999999975	-1.55388999999999999	Nantes	Nantes, Loire-Atlantique, France	{home}	place.12071176627705910	1c76e3bf-4467-45e2-aaa5-5b0a175058ea
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	43.6044399999999968	1.44194	Toulouse	Toulouse, Haute-Garonne, France	{}	place.6563401330812120	773cb72e-b1fa-43c6-a75d-77af5c169fbf
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	43.1188900000000004	6.12861000000000011	Hyères	Hyères, Var, France	{}	place.9085789222755030	3a4242eb-fdc6-4a12-83c2-f6582107125f
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	42.2078716899359989	9.08949437809990002	Corse	Corse-du-Sud, France	{}	region.13230085263412890	ba528487-ed9f-433d-a74d-34be178f6a76
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	44.1272200000000012	4.08082999999999974	Alès	Alès, Gard, France	{}	place.8110050009966090	1f6772c1-6f4c-4ffd-90e4-9249b6d46ce0
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	46.1594399999999965	-1.15138999999999991	La Rochelle	La Rochelle, Charente-Maritime, France	{}	place.5273423917392330	940cb33d-0aac-4fa6-a028-1a1e0c8a8def
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	44.018889999999999	-0.311670000000000003	Sarbazan	Sarbazan, Landes, France	{home}	place.14049125141144140	0a3e57c4-e3d1-42b0-9895-62c8e1a146bb
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	48.6472199999999972	-2.00889000000000006	Saint-Malo	Saint-Malo, Ille-et-Vilaine, France	{}	place.7446188809962050	73f53551-e7b5-478e-b0d0-4e9b191ffb0c
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	37.3833300000000008	-5.98332999999999959	Séville	Séville, province de Séville, Espagne	{}	place.2169753145274040	ce1fd1ce-932c-4568-993c-56a37ac904c5
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	51.4799999999999969	-3.18000000000000016	Cardiff	Cardiff, Cardiff, pays de Galles, Royaume-Uni	{}	place.12244877020582560	5d973697-dc18-4193-9341-5cf8b33e14fb
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	55.9500000000000028	-3.19889000000000001	Édimbourg	Édimbourg, Ville d'Édimbourg, Écosse, Royaume-Uni	{}	place.11160663834193200	ab4444bd-e65e-450e-9ca3-cc864fcc7850
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	51.5072199999999967	-0.127500000000000002	Londres	Londres, Grand Londres, Angleterre, Royaume-Uni	{}	place.8780954591631530	290b8143-2a9b-4d81-9d47-1efc0336b8ee
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	52.3780000000000001	4.90000000000000036	Amsterdam	Amsterdam, Hollande-Septentrionale, Pays-Bas	{}	place.9718548927723970	31d15dc3-0337-468e-af7a-f187c0ea6812
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	55.6761100000000013	12.5688899999999997	Copenhague	Copenhague, Hovedstaden, Danemark	{}	place.12206786692508700	e4f9bfdf-fc72-4496-a8fd-1c947e3a16ae
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	52.5166699999999977	13.3833300000000008	Berlin	Berlin, Allemagne	{}	place.14094307404564380	df47cb22-d710-49c9-891b-fb673f75e994
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	56.947499999999998	24.1069400000000016	Riga	Riga, Lettonie	{}	place.7084703387395980	36f985e0-234d-4eff-af4f-cdfe2b7b024b
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	41.1499999999999986	-8.59999999999999964	Porto	Porto, Porto, Portugal	{}	place.3993843309213680	4e85aa69-7dc7-4201-a438-976ed40bd1c5
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	38.7166700000000006	-9.16666999999999987	Lisbonne	Lisbonne, Région de Lisbonne, Portugal	{}	place.15310355156681280	3674eb04-722e-4932-ad5f-d93d5ce91341
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	34.1107038598119985	9.56116835557130074	Tunisie	Tunisie	{}	country.15658724239959060	1da4b58c-48c1-4be4-a467-6d1171235ad6
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	13.5199999999999996	2.10899999999999999	Niamey	Niamey, Niamey, Niger	{}	place.326898313394265	bf7ef5e7-9d5c-4fd8-a85c-787dbdcc184c
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	12.1400000000000006	-86.2740000000000009	Managua	Managua, département de Managua, Nicaragua	{}	place.7083153633778392	ba24d3c2-0961-457a-b586-a21057d5c365
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	11.9333299999999998	-85.9500000000000028	Granada	Granada, Nicaragua	{}	region.7622156384855600	94da13f3-26af-482f-aab8-aca6f447eb52
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	21.1605600000000003	-86.8474999999999966	Cancún	Cancún, Quintana Roo, Mexique	{}	place.6620806973810330	cfedcadb-ef53-4af5-b947-b787ed64a55a
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	16.7366700000000002	-92.6383299999999963	San Cristóbal de Las Casas	San Cristóbal de Las Casas, Chiapas, Mexique	{}	place.12709648921542130	7a92eba4-166f-414e-bcea-fa7fa227bc44
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	17.509170000000001	-91.9822199999999981	Palenque	Palenque, Chiapas, Mexique	{}	place.11065305950721970	288f0f28-bc98-45a7-a9a6-8149614d1cac
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	16.9333300000000015	-89.8833300000000008	Flores	Flores, département du Petén, Guatemala	{}	place.4713952278372880	50893b05-3471-4e85-b5b7-11c0fbb73fbd
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	17.4986099999999993	-88.1886099999999971	Belize City	Belize City, Belize	{}	place.7901765729342960	6f04abcd-f848-4a75-b8ab-bbcfd48efc29
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	17.2197443750000012	-89.6198043750000011	Tikal	Tikal, Flores, département du Petén, Guatemala	{historic-site,historic}	poi.635655237506	e5b1452c-28fa-4938-9188-4c122949c31e
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	20.2147199999999998	-87.4288899999999956	Tulum	Tulum, Quintana Roo, Mexique	{}	place.10242092816513090	97faa76f-b9e1-440c-bcae-b9c51e9ad2b8
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	11.5404470000000003	-85.7014589999999998	Puerto Moyogalpa	Puerto Moyogalpa, Moyogalpa, Rivas, Nicaragua	{}	poi.68719552411	e600756c-a19b-4ea0-ac49-0bdf0d5c751c
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	11.2554850000000002	-85.8711289999999963	San Juan del Sur	San Juan del Sur, Rivas, San Juan del Sur, Rivas, Nicaragua	{}	poi.171798772767	3913b9dd-7d18-4609-bf61-c5787fc2a15b
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	-22.0369658950000016	-42.1661668410430011	Rio de Janeiro	Rio de Janeiro, Brésil	{}	region.17016887418070630	9a591855-2e42-49cd-8477-3c07db733d51
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	33.7193609999999993	73.074144000000004	Islamabad	Islamabad, territoire fédéral d'Islamabad, Pakistan	{}	place.5986735037190724	9dae64de-15e3-492a-b06a-c5c874f8d3b8
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	34.3782869942969995	73.4686178672940002	Muzaffarabad	Muzaffarabad, Azad Cachemire, Pakistan	{}	district.9558239385040040	fb00272c-5e95-4c37-8498-329a8bb8d860
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	34.5506738109080018	73.3525733649729972	Balakot	Balakot, Khyber Pakhtunkhwa, Pakistan	{}	place.9946218168330250	d2aacede-ba75-4960-8691-4cc910bbef36
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	13.75	100.516670000000005	Bangkok	Bangkok, Bangkok, Thaïlande	{}	place.12180547005527470	7dc8d7d2-cf58-4d48-b382-6ea8247a3162
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	18.8372199999999985	98.9705600000000061	Chiang Mai	Chiang Mai, Thaïlande	{}	region.11680898309151180	720ae736-11ab-4735-9939-0769b5ffe139
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	19.3586099999999988	98.4399999999999977	Pai	Pai, Mae Hong Son, Thaïlande	{}	place.6414726645707250	53c2a10c-667f-4618-95d7-58c8cd5707a3
b7240ce1-260b-4dbb-b70d-161f246ba8dd	\N	18.2958209691450016	99.4941828854429957	Lampang	Lampang, Thaïlande	{}	region.9612150780111750	b89f0b5f-d08c-4826-88d1-699b19ba2db3
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8412901421090027	-0.57321014860644004	Le Bistrot Régent	Le Bistrot Régent, 53 Rue Saint Rémi, Bordeaux, Gironde 33000, France	{french-restaurant,french-food,restaurant}	poi.1176821054607	2208d6f3-d20a-48cd-845b-820eee85f3c2
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8377740562180023	-0.568101942148580008	The Frog & Rosbif	The Frog & Rosbif, 23 rue Ausone, Bordeaux, Gironde 33000, France	{bar,beer,pub}	poi.1254130462866	846f6660-087a-40bc-ba99-5c20c6befa08
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8378779836699977	-0.575499712962119991	Le Cheverus Café	81 Rue Du Loup, 33000 Bordeaux, France	{bar}	address.4963406256842742	83a6d228-f8e9-4330-992d-2d4b78d9cb9a
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8376280429690013	-0.571905244549659963	La Vie Moderne	La Vie Moderne, 72 cours Alsace Lorraine, Bordeaux, Gironde 33000, France	{bar,pub,alcohol,liquor,beer}	poi.635655205191	daf04815-de03-4596-92cc-4faadd445625
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8354494120560005	-0.571364301555099985	Grosse cloche de Bordeaux	grosse cloche de Bordeaux, Rue Saint-James, Bordeaux, Gironde 33000, France	{historic-site,historic,attraction}	poi.979252562279	bdee902a-6da7-4667-9500-642f098c65a6
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8596815000000007	-0.554213999999999984	Cap Sciences	Cap Sciences, Hangar 20, Quai de Bacalan, Bordeaux, Gironde 33300, France	{science-museum,science,museum,tourism}	poi.773094205824	404e6fdb-01a3-4421-bb13-566d4d9dc662
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8648249514900002	-0.557326167978710041	Iboat	Iboat, Bassin à Flot n°1, Bordeaux, Gironde 33300, France	{concert-hall,music}	poi.644245119169	4f7ae7c9-3465-479e-8876-d5ceadaf642f
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8435641838609982	-0.564728522767219965	L'Estacade	L'Estacade, Quai des Queyries, Bordeaux, Gironde 33100, France	{french-restaurant,french-food,restaurant}	poi.704374715673	6ad260bc-a14f-405c-b453-e7f2645646ab
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8521008847719997	-0.572102858468810038	Au Rêve	Au Rêve, 10 place du Marché Chartrons, Bordeaux, Gironde 33000, France	{restaurant,food}	poi.77309420838	1039dbbf-2f16-4cda-86f9-206df882bfce
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.839765499807001	-0.570934928310089962	Aux Quatre Coins du Vin	Aux Quatre Coins du Vin, 8 rue de la Devise, Bordeaux, Gironde 33000, France	{wine-bar,wine,bar,alcohol}	poi.317827674098	74163d81-61d1-4a6f-8f2e-3842d2f0e573
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8394855090630031	-0.568716973162330053	Ragazzi Da Peppone	9 Quai Richelieu, 33000 Bordeaux, France	{restaurant}	address.3932491328736422	91a02bca-3490-4101-89e6-c5cd8352e8fd
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8415136508359993	-0.574037699290489978	Galerie Bordelaise	Galerie Bordelaise, 33000 Bordeaux, France	{attraction}	address.6699286073242626	136216fa-90dd-47fe-b907-a628dd40c168
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8414876119880006	-0.570019133943119982	place de la Bourse	place de la Bourse, Place de la Bourse, Bordeaux, Gironde 33000, France	{attraction,monument}	poi.781684063383	5517b210-518e-4179-be62-b4cd55ff519f
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8523089999999982	-0.572523000000000004	Halles des Chartrons Bordeaux	Halles des Chartrons Bordeaux, Place du Marché des Chartrons, Bordeaux, Gironde 33000, France	{art-gallery,art-galleries,galleries,painting,art,gallery,tourism}	poi.1099511639969	5f7d4446-69c0-4318-9ff1-a4fa8f5961f9
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.845639580213998	-0.573001565876550045	place des Quinconces	place des Quinconces, Esplanade des Quinconces, Bordeaux, Gironde 33000, France	{picnic-site,park}	poi.154618843359	fc2e66cd-029e-4f61-b4ce-56d1d58e5846
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8292050000000017	-0.598191000000000028	stade Chaban-Delmas	stade Chaban-Delmas, Place Johnston, Bordeaux, Gironde 33000, France	{soccer-stadium,leisure,american-football}	poi.266288020358	6ab96939-c695-49e7-9b12-f9f26440cfce
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8558533899560032	-0.567219572241720038	Chez l'daron	Place Paul Et Jean-Paul Avisseau, 33300 Bordeaux, France	{restaurant}	address.2108563742035794	770af30d-d41a-44d0-8630-b3366c0b6c9f
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8552403161310025	-0.567446162568119972	Le ZAC	7 Rue André Darbon, 33300 Bordeaux, France	{fast-food}	address.7667954255524568	ec00dfb6-d6e3-434d-a9dc-62818e4fe68e
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8395985285970013	-0.570602257842130034	Cappadoce	Cappadoce, 5 rue des Bahutiers, Bordeaux, Gironde 33000, France	{greek-restaurant,greek-food,fast-food}	poi.335007516757	413b6fb3-b5f8-46b1-b417-30102e56a49b
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8391676879479988	-0.571910123358689959	Chez Coluche	Chez Coluche, 4 rue du Pas-Saint-Georges, Bordeaux, Gironde 33000, France	{kebab,fast-food}	poi.644245106050	66e27cde-4a14-4d5d-a92e-d5455157e5c5
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8406329999999969	-0.57298300000000002	The Houses of Parliament	The Houses of Parliament, 11 rue du Parlement Sainte-Catherine, Bordeaux, Gironde 33000, France	{bar,alcohol}	poi.120259178073	4973016a-cc2e-403a-85af-c9567b55b8c5
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8403303687739978	-0.571297043298499951	Rue Du Parlement Saint-Pierre	21 Rue Du Parlement Saint-Pierre, 33000 Bordeaux, France	{bar}	address.8143118266101356	7f3792d9-20c4-428c-9f1e-88cb75311a8f
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8381637554980017	-0.570932033943860051	Le Pavillon Noir	Le Pavillon Noir, 5 rue du Cerf-Volant, Bordeaux, Gironde 33000, France	{bar,pub,alcohol,liquor,beer}	poi.773094127806	60a98cd3-c107-4353-95bb-308607a0f26d
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8544136997950034	-0.569177916074929957	Le boucher (fermé)	35 Rue Borie, 33300 Bordeaux, France	{restaurant}	address.6705763709341652	e1aba23d-8891-49d4-a14f-d5edfd122a67
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2971523324429981	-0.372946460350050024	Chez Refik	14 Rue Tran, 64000 Pau, France	{fast-food}	address.719200752140082	b27a0e52-52db-423f-b53d-b67cdeffdc3f
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2964709999999968	-0.372472000000000025	L'imparfait	L'imparfait, Pau, Pyrénées-Atlantiques 64000, France	{bar,pub,alcohol,liquor,beer}	poi.94489327573	7d73e8b3-9fe9-4b3b-9a55-abd7aa40eba7
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2964049029880016	-0.37234745119474999	Le lavoir	20 Rue Du Hédas, 64000 Pau, France	{restaurant}	address.5425246696411188	9b024926-f412-4a3e-b59d-c07318e15403
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2950352812810024	-0.373796251802989976	Au Grain de Raisin	Au Grain de Raisin, Pau, Pyrénées-Atlantiques 64000, France	{wine-bar,wine,bar,alcohol}	poi.730144541664	c6ea9c6b-b268-4182-9791-bce7fb11d5a1
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2966433923039986	-0.373958859417840017	La cantine du boucher	2 Place Gramont, 64000 Pau, France	{restaurant}	address.2889745460028026	4f17f16e-938f-4f4a-8bee-2c633cd3e0aa
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2994058396369965	-0.362986224482739983	Le Garage	Le Garage, 49 rue Emile Garet, Pau, Pyrénées-Atlantiques 64000, France	{bar,alcohol,pub}	poi.833223722687	8a3574ae-aa46-47ab-b7fb-dd6f3082f649
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2995607948040018	-0.363117466291190016	Casa De Mima	58 Rue Émile Garet, 64000 Pau, France	{fast-food}	address.3314229272060958	fdac4502-7883-432e-9f6d-5f4a996a6887
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2977180000000033	-0.373555000000000026	TSF	19 Rue Jean-Baptiste Carreau, 64000 Pau, France	{building}	address.1970328006641800	deacb3aa-c022-4648-a0c6-7b1e7885d76c
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2978540081800034	-0.370989112833019996	Café du Palais	7 Rue Saint - Jacques, 64000 Pau, France	{restaurant}	address.417763660203822	b323c03d-662a-4375-874b-9a58d2b22854
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.3198443294229989	-0.365082328839989978	Novae Communication	2 Avenue Du Président Pierre Angot, 64000 Pau, France	{building}	address.3482115339843114	e943a683-1b2d-478c-adce-12136175d4c3
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.3137887870629967	-0.366366780960759975	IUT des Pays de l'Adour	Avenue De L'université, 64000 Pau, France	{building}	address.2293774384186568	6fc231aa-f2d0-4d65-a0ee-2331c3d14bfc
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2957994378890021	-0.372201360308890006	La station	8 Rue René Fournets, 64000 Pau, France	{bar}	address.2807540069167008	fc21844a-9a7a-447c-8b60-2d7ff799d098
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2934349842790027	-0.369635746087299988	The Galway	20 Boulevard Des Pyrénées, 64000 Pau, France	{bar,pub}	address.7856749945019652	e4461b5f-5e75-45d2-8785-3170b1bb11f0
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8380052593609975	-0.572086283672979978	Funky Burger	Funky Burger, 5 rue du Loup, Bordeaux, Gironde 33000, France	{fast-food,fast-food}	poi.206158444970	cef0a8ca-ab60-4555-afca-3ad7a346591a
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8377417212309979	-0.575501672137470055	Le Fiacre	Le Fiacre, 42 rue Cheverus, Bordeaux, Gironde 33000, France	{rock-nightclub,nightclub,club,bar}	poi.867583445236	ee5e5ec2-e51e-4d70-a522-fc2aecb97159
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8365068651979968	-0.571452619831010034	Jeux Barjo	12 Rue Saint-James, 33000 Bordeaux, France	{gaming,bar}	address.6917103138168592	7f6c6671-5267-4358-896d-c86e9a06b9d8
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8437040930709969	-0.574166627691800047	Le Monseigneur	Le Monseigneur, 42 allée d'Orléans, Bordeaux, Gironde 33000, France	{nightclub,club,night-club,disco,bar}	poi.25769901370	459527d3-d1bc-4d88-b0e4-2bffb40cde56
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8368350063789975	-0.572553743672949977	Les Comptoirs de Magellan	16 Rue Ravez, 33000 Bordeaux, France	{shop}	address.6227167157907006	201de81e-b815-40bf-8edc-6147061450c1
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2992546123210005	-0.362882014202239978	Chez moi	48 Rue Henri Faisans, 64000 Pau, France	{home}	address.6392644515059902	7a28c2d6-78fc-440e-b590-6d1b81e6df1b
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2964780000000005	-0.366165999999999991	Chez Marion et moi	10 Rue Gambetta, 64000 Pau, France	{home}	address.2926134591753650	b432552d-b5c2-4600-bbf7-6f8c42828814
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8375305693080008	-0.572969645330649979	Clever age	3 Rue Ravez, 33000 Bordeaux, France	{building}	address.6227167157907006	6b3e89cc-d23a-4959-abcf-2ee1b92f1998
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8528103980270032	-0.572859242904779964	Cambridge Pub	Cambridge Pub, 27 rue Rodé, Bordeaux, Gironde 33000, France	{gastropub,bar,pub}	poi.721554598679	6fe37020-345b-453a-a053-756a31bdcc08
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8526581146959984	-0.572505737107690038	Le Bistrot des Anges	19 Rue Rode, 33000 Bordeaux, France	{restaurant}	address.2572590478751268	c86cba28-9b89-49c8-b7bf-d7b50ae3e5d9
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8317905329589976	-0.569640365534019977	Titi Twister	76 Rue Leyteire, 33000 Bordeaux, France	{bar,beer}	address.2587626165853482	7f740bea-6bde-4085-9511-30b0041fafea
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8480874559970033	-0.564634984132389994	Parc aux Angéliques	Parc aux Angéliques, Promenade Edmond Géraud, Bordeaux, Gironde 33100, France	{park,leisure}	poi.901943138603	a90bd22a-e5ef-4b7e-bd2c-61ea2c9b3011
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8453420000000023	-0.560752999999999946	Jardin Botanique	Jardin Botanique, Quai de Queyries, Bordeaux, Gironde 33100, France	{botanical-garden,garden,botanical,leisure,gardener}	poi.1211180807777	5d8e00a7-d8f5-42cd-a217-d62bab206c41
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8623214827839973	-0.524620538077280041	Le Rocher de Palmer	Le Rocher de Palmer, 1 rue Aristide Briand, Cenon, Gironde 33150, France	{conference-center,music}	poi.1159641181693	242dd165-e539-4f3b-9c40-95995037dd28
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8618416660839969	-0.524115303213400052	Ze Rock	Ze Rock, Cenon, Gironde 33150, France	{french-restaurant,french-food,restaurant}	poi.1005022372886	f03f5395-752e-4076-814c-f79cae799cda
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.853290381188998	-0.518342427963530028	Paradoxe (La cape)	9 Allée De La Morlette, 33150 Cenon, France	{restaurant}	address.1157789832559014	a65247d6-315b-4ace-8026-806e66938c81
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8779201793480027	-0.533472403429170017	Cafe Du Printemps	2 Place Aristide Briand, 33310 Lormont, France	{restaurant}	address.7964506815511182	5ac4ab8c-f6ed-4f4e-b470-0b66f58bbd20
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8417465737420002	-0.569093925624230002	Miroir d'eau	Miroir d'eau, Quai du Maréchal Lyautey, Bordeaux, Gironde 33000, France	{attraction}	poi.206158513719	2178783f-ca11-4c72-b293-104b631efc68
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8387686100790006	-0.568492086747879988	Porte Cailhau	porte Cailhau, Rue de la Porte Cailhau, Bordeaux, Gironde 33000, France	{historic-site,historic,attraction,monument}	poi.335007456325	59068252-02f7-48b0-a8d8-8d16a67d4f87
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8341025757720004	-0.563272331880629973	Les Runes	Les Runes, Bordeaux, Gironde 33800, France	{bar,pub,alcohol,liquor,beer}	poi.816043843435	7f7d881b-d560-4ebe-b6ca-c671d1ae62b2
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8388597294259981	-0.568733782368480045	Ambrosia (ancien Chabrot)	32 Rue Du Chai Des Farines, 33000 Bordeaux, France	{bar}	address.6031386392139450	a70169f3-ab51-4527-a882-03ace73f79f3
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8400064150250017	-0.569380645983999956	The Charles Dickens	9 Quai De La Douane, 33000 Bordeaux, France	{bar,pub}	address.4296707406791978	b0ab3fde-ec6d-4c4c-a9ff-8e9214dff2e2
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8437797914589993	-0.570794831810639947	The Dog And Duck	5 Quai Louis Xviii, 33000 Bordeaux, France	{bar}	address.7951894094644808	961a05e9-82a5-4996-b662-f350c0a87975
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8575390000000027	-0.562653999999999987	Chez Nina et moi	24 Rue Maurice, 33300 Bordeaux, France	{home}	address.798129795412660	c151bbaf-4bb4-42c4-a155-8346db7d352d
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.834777379854998	-0.573650589444229975	The Blarney Stone	The Blarney Stone, 144 cours Victor Hugo, Bordeaux, Gironde 33000, France	{bar,alcohol,pub}	poi.798863941139	9a702521-84ec-4b87-bdeb-84be76e57f76
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8377570000000034	-0.577629999999999977	Cathédrale Saint-André	Cathédrale Saint-André, Place Pey-Berland, Bordeaux, Gironde 33000, France	{church,christian,place-of-worship,attraction}	poi.1005022357250	8cf48dce-9970-4221-aac1-5389c42183ce
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8376035000000002	-0.576582000000000039	Tour Pey-Berland	Tour Pey-Berland, Place Pey-Berland, Bordeaux, Gironde 33000, France	{monument,landmark,historic}	poi.403727003656	b14bf2d4-f0a2-4587-8ef3-5b013b34fb54
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8378901406180006	-0.574820422406860043	Dick Turpin's	72 Rue Du Loup, 33000 Bordeaux, France	{bar}	address.4963406256842742	d2aab137-1820-4a6e-8c5a-21317728054a
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.837896533638002	-0.57440000000052005	DBD	62 Rue Du Loup, 33000 Bordeaux, France	{shop}	address.4963406256842742	c004ff25-4956-4898-b714-18280c86936c
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8545778382439977	-0.56979584729706001	The Golden Apple	46 Rue Borie, 33300 Bordeaux, France	{bar,beer,pub}	address.6705763709341652	ad05ce07-93f8-4e64-8845-1849225e2adc
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8589119999999966	-0.512997999999999954	Coloc des Eglantiers	16 Rue Des Églantiers, 33150 Cenon, France	{home}	address.207070078589308	63876ff3-e85a-4132-8609-d9e126a3caae
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8771182133610012	-0.512371665708880042	Rue Cantelaudette	20 Rue Cantelaudette, 33310 Lormont, France	{building}	address.912192532709772	e46ccbf3-4764-4c1f-a916-369437c424d3
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8454420259250028	-0.574890839104360007	monument aux Girondins	monument aux Girondins, Place des Quinconces, Bordeaux, Gironde 33000, France	{historic,attraction}	poi.77309418681	2d749906-0730-4c47-8700-644da235d1a5
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8551877842360014	-0.570700655157129977	La Table de Becassine	La Table de Becassine, 63 Rue Borie, Bordeaux, Gironde 33300, France	{french-restaurant,french-food,restaurant}	poi.1125281468898	a5b6c895-9160-4db8-afb0-2b6d4a6a30c6
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8378737458349974	-0.567405960259030007	La Tanière	La Tanière, Quai Richelieu, Bordeaux, Gironde 33000, France	{french-restaurant,french-food,restaurant}	poi.137438956756	a270a000-3d34-4142-898c-165139057a9e
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.837939672297999	-0.567658532695270002	Sweeney Todd's	Sweeney Todd's, 2 cours d'Alsace-Lorraine, Bordeaux, Gironde 33000, France	{bar,alcohol,pub}	poi.395137083573	3ff771d9-431c-46cf-b03a-9744e1a5e080
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.854925999999999	-0.567926000000000042	Clever Age	9 Rue André Darbon, 33300 Bordeaux, France	{building}	address.7667954255524568	022dcf41-506e-4617-9783-d1a39f106333
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8490457413990029	-0.560069182751219974	DARWIN Éco-Système	DARWIN Éco-Système, 87 quai des Queyries, Bordeaux, Gironde 33100, France	{event-space,events-venue,attraction}	poi.833223657651	8f8008ff-683a-4065-abe4-6248ae480c32
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8425439999999966	-0.573635499999999965	grand Théâtre	grand Théâtre, Place de la Comédie, Bordeaux, Gironde 33000, France	{theatre,theater,music,show-venue,concert,concert-hall}	poi.1185411002966	e27386d7-1ddf-4407-9ee5-ae5ad0b5331f
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8427268196450015	-0.573890067940750037	Le Quatrième Mur	Le Quatrième Mur, Opéra National de Bordeaux - Grand-Théâtre, Bordeaux, Gironde 33000, France	{bistro,restaurant}	poi.1133871400145	e08d8dac-30b0-4370-81ca-97053cd6ae0b
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8417911818940027	-0.573615023473040053	Bodega Bodega	Bodega Bodega, 4 Rue Piliers de Tutelle, Bordeaux, Gironde 33000, France	{bar,pub,alcohol,liquor,beer}	poi.438086717953	ef177cc6-d3c7-4f75-8b45-ec2bff9421ab
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8389780667690019	-0.569865052288360041	La Petite Savoie	La Petite Savoie, 27 Rue des Argentiers, Bordeaux, Gironde 33000, France	{swiss-restaurant,swiss-food,cross,restaurant}	poi.609885363421	9f7c47ed-6154-4f4f-b412-b71288756bcf
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8398869999999974	-0.570618999999999987	Place Saint-Pierre	Place Saint-Pierre, Place Saint-Pierre, Bordeaux, Gironde 33000, France	{picnic-site,park}	poi.25769891165	753bb35a-55e9-4fc7-8348-0efe590a7b49
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8406040721299988	-0.570412297440549998	Mélodie	Mélodie, 6, Rue des Faussets, Bordeaux, Gironde 33000, France	{eastern-european-restaurant,eastern-european,eastern,restaurant}	poi.652835069291	9d8c9eb0-fa8c-4854-a46c-acb76983ca2b
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8435592954440025	-0.563953369512769975	Journal Sud Ouest	Journal Sud Ouest, 23 quai de Queyries, Bordeaux, Gironde 33100, France	{business,service,office,building}	poi.996432446568	b5b62a29-8a93-463f-ad42-aeae94e1592d
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8596533819209995	-0.557147085313649981	Okinii	Okinii, 13 Cours Édouard Vaillant, Bordeaux, Gironde 33300, France	{sushi-restaurant,sushi,japanese-restaurant,japanese-food,restaurant}	poi.197568534040	5f5bae82-e7b4-4a1b-a7b7-15913a0da916
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8363408057300035	-0.566267024360849969	Porte de Bourgogne	porte de Bourgogne, Place Bir-Hakeim, Bordeaux, Gironde 33000, France	{historic-site,historic,attraction,monument}	poi.85899380816	45ce690b-d901-4360-a245-0357bbf3c73a
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8369789999999995	-0.587770000000000015	Bowling Mériadeck	Bowling Mériadeck, 2 Terrasse du Général Koenig, Bordeaux, Gironde 33000, France	{bowling,bowl,bowling-alley,leisure,bowling-alley}	poi.8590007573	c7d58f5c-ae31-4c5b-9b26-65bb0a5c565f
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.853806560052	-0.566805904717940012	Molly Malone's	Molly Malone's, 83 quai des Chartrons, Bordeaux, Gironde 33300, France	{bar,restaurant,pub}	poi.566935752853	64e9d648-f920-429a-b25e-8710fbd4011b
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.855924980521003	-0.562111373321059982	Le Txistu	Le Txistu, Hangar 15, Bordeaux, Gironde 33300, France	{spanish-restaurant,spanish-food,restaurant}	poi.120259103714	1a176483-3897-4df7-9b23-52be8277dc5c
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8518655252870033	-0.571085552396550011	Paul's Place	Paul's Place, 76 rue Notre-Dame, Bordeaux, Gironde 33000, France	{coffee,cafe}	poi.266288032558	8a710207-e2b5-45a7-86cf-46af8135efdf
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8380124821729993	-0.573030187977230043	Mangez Moi	Mangez Moi, 27 rue du Loup, Bordeaux, Gironde 33000, France	{fast-food}	poi.764504229246	ae7561f4-70e2-4a39-8039-5cb9aa2a4016
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8535769121169992	-0.566055529316420003	Skateparc des Chartrons	Skateparc des Chartrons, 106 quai des Chartrons, Bordeaux, Gironde 33300, France	{skating-rink,skate,sports-centre,sports,sport,skateboard}	poi.103079301935	6374a9e4-6fce-4678-9979-ada67404dc9c
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8486970000000014	-0.577729500000000007	jardin public de Bordeaux	jardin public de Bordeaux, Place du Champ de Mars, Bordeaux, Gironde 33000, France	{garden,leisure,gardener}	poi.773094212387	678a1cb1-7bf3-4d69-9cb1-311b9748d21e
426aea13-1630-4b54-bfb1-f9f8f2b7c3f1	\N	44.8383001162209993	-0.569687611749030043	Le Sur Mesure - Bordeaux	Le Sur Mesure - Bordeaux, 17 Place du Palais, Bordeaux, Gironde 33000, France	{beer-bar,beer,bar,alcohol}	poi.1013612288714	9b419f8a-a2be-4277-8620-fee6a3bfb2e9
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2952733556539968	-0.372396075967529994	Café du Passage	Café du Passage, Rue Joffre, Pau, Pyrénées-Atlantiques 64000, France	{tapas,tapas-restaurant,spanish-restaurant,spanish-food,restaurant}	poi.609885413797	b3ee1522-f449-4bd6-84bb-e77d3156ee37
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2938908765709982	-0.370882375994720015	place Royale	place Royale, Place Royale, Pau, Pyrénées-Atlantiques 64000, France	{park}	poi.816043845216	3d5b1b15-d7b4-4693-91e1-526645a4b14c
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2929313182529967	-0.37087753554656	Sentiers Du Roy	Sentiers Du Roy, 64000 Pau, France	{attraction}	address.8465040424066286	fac2adfc-05a0-435b-ac1c-e6990c5590e1
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2958399999999983	-0.368557000000000023	Place Clemenceau	Place Clemenceau, Place Clemenceau, Pau, Pyrénées-Atlantiques 64000, France	{picnic-site,park}	poi.824633752946	c26d3883-f491-48f4-9ef2-682d65702459
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.3033969999999968	-0.369968000000000019	Chez Laurette	12 Place Du Foirail, 64000 Pau, France	{restaurant}	address.8875898928629052	c3c40a60-9ec3-4443-9eab-95a42d71952d
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2994874082249979	-0.369180339837979987	Les Halles	Les Halles, Place de la République, Pau, Pyrénées-Atlantiques 64000, France	{farmers-market,farmers,market,shop}	poi.1013612310724	4fbe7293-5e6c-4757-a6a0-9db6d72d6658
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2950673352429973	-0.3591940003238	Théâtre de Verdure	Avenue Du Général Poeymirau, 64000 Pau, France	{theatre,music}	address.582661788434568	3605d1d3-dd73-4495-88af-d1115393ee5c
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.295698999999999	-0.360499999999999987	Parc Beaumont	Parc Beaumont, Parc Beaumont, Pau, Pyrénées-Atlantiques 64000, France	{park,leisure}	poi.335007494744	b99a9219-0310-416d-8b81-3f26c34e9a0b
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.3004104884649976	-0.361690247369999995	Show Case Time	8 Rue Arribes, 64000 Pau, France	{bar,music}	address.3050347189448902	2f37bcb2-4dc5-471b-9c9f-cc498e9ae4d3
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2961847952409968	-0.367328165929790007	Connemara Irish Pub	Connemara Irish Pub, 17 rue Valéry Meunier, Pau, Pyrénées-Atlantiques 64000, France	{irish-pub,bar,alcohol,liquor,beer}	poi.1176821056374	c5862da1-2a6d-40d5-b3b9-3e191a94e5a7
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2971661814359976	-0.372956400081859984	Chez Marion	11 Rue Tran, 64000 Pau, France	{home}	address.719200752140082	96155743-0363-448c-aab1-935d17d87247
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2999420000000015	-0.373883000000000021	Coloc Ben, Billy et moi	2 Rue Lapouble, 64000 Pau, France	{home}	address.659448010337100	601a23e7-24b8-4497-9baa-ae6b248f74f7
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2999059007429992	-0.374538331212689979	Red Lion	Red Lion, Pau, Pyrénées-Atlantiques 64000, France	{bar,pub,alcohol,liquor,beer}	poi.824633808021	f526eb9c-05a1-45f7-a25c-92c0dacc8bff
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2972712974650022	-0.373970622402239994	L'entropie	27 Rue Bernadotte, 64000 Pau, France	{bar}	address.1789467769537038	6addd87b-34ba-47d2-b482-9a2256dd6019
326ac9a9-fe6f-426b-ba26-02cbe47a4cae	\N	43.2966365049160018	-0.373432266954929981	Le Durango	9 Rue De La Fontaine, 64000 Pau, France	{music}	address.5398178475315254	6cfd6a4b-927a-4d72-816c-f34dbabeddbd
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2155440000000013	-1.55323100000000003	Quê me	15 Rue De La Juiverie, 44000 Nantes, France	{restaurant}	address.4240290832710858	2a398cea-d610-41c5-be89-9846d53c9d59
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2124850000000009	-1.57283700000000004	Boulangerie d'Honoré	Boulangerie d'Honoré, 2 Place Catinat, Nantes, Loire-Atlantique 44100, France	{bakery,shop}	poi.592705542726	0aefa0cb-37b7-4c1e-826c-cb84fce13b6e
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2145750000000035	-1.56529800000000008	L'autre Boulangerie	4 Rue Cassini, 44000 Nantes, France	{bakery}	address.6337429689428030	4f2ca5ca-408f-4fb1-bd04-72586a53464d
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2147160000000028	-1.56502999999999992	Les Jardins de Paon	5 Rue Copernic, 44000 Nantes, France	{shop}	address.6022487229967950	9d146e8c-6ade-436b-9a66-486259497b29
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2113989401959984	-1.5495623514832999	Le Coup du Lapin	Le Coup du Lapin, 21 rue des Olivettes, Nantes, Loire-Atlantique 44000, France	{french-restaurant,french-food,restaurant}	poi.962072674876	f18b0d80-adbf-43b4-ab89-1f5183a6b6f8
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.1948209999999975	-1.56659499999999996	Transfert	Transfert, Rezé, Loire-Atlantique 44400, France	{theme-park-ride-attraction,theme-park,ride,attraction,tourism}	poi.1185411025485	f5b38323-9465-473f-82f0-4c76341862e1
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2113840000000025	-1.54164900000000005	Akeneo	8 Quai Magellan, 44000 Nantes, France	{building}	address.1808876443272904	5abf414f-4da7-41d5-87a8-e8b340300e8a
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2150210000000001	-1.54908299999999999	Miroir d'eau	Miroir d'eau, Square Élisa Mercœur, Nantes, Loire-Atlantique 44000, France	{fountain,attraction}	poi.455266631254	4a021bb2-8b9a-4087-bb0e-07805b6c10dc
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2091330237189979	-1.5754670278909999	Café Sur Cour	Café Sur Cour, Place Daubenton, Nantes, Loire-Atlantique 44100, France	{french-restaurant,french-food,restaurant}	poi.292057832091	6d640267-67ce-42b1-a916-ad00cb9ea105
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2080580000000012	-1.57058399999999998	Ecole de Batterie Dante Agostini	92 Quai De La Fosse, 44100 Nantes, France	{music}	address.4332108522468184	7b8da909-e303-461b-9a26-9421a3fada71
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2165834425530022	-1.5552831641346001	Fleming's Irish Pub	22 Rue Des Carmes, 44000 Nantes, France	{bar,beer}	address.7372568735523816	c0d64c0f-adfa-4727-85da-fb0d4a597810
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2193131631889997	-1.55508169832729992	Le Labo	Le Labo, 19 rue Léon Blum, Nantes, Loire-Atlantique 44000, France	{bar,pub,alcohol,liquor,beer}	poi.1013612332117	287f822f-2828-468e-97a6-a6b9bc375dd4
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2126177481120024	-1.56096796951259997	Queen's head	11 Rue Jean-Jacques Rousseau, 44000 Nantes, France	{bar}	address.1417619346771326	e9adbdd2-2e64-4101-a001-8251e7dda395
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2198210000000032	-1.58169599999999999	Chez JJ	46 Avenue Du Parc De Procé, 44100 Nantes, France	{home}	address.5039221126660958	f88dfeb7-4037-491a-8997-07b94bcb178b
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2051003842190013	-1.55777406173619992	Le Melting Potes	26 Boulevard De La Prairie Au Duc, 44200 Nantes, France	{restaurant,fast-food}	address.8291381410599260	46b4375c-74a0-4490-a3f5-f7b82d5abbb9
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2061418989589967	-1.56454003124960006	Les Machines de l'Île	Les Machines de l'Île, Boulevard Léon Bureau, Nantes, Loire-Atlantique 44200, France	{theme-park,tourism,amusement-park}	poi.489626291296	a0029a96-e99d-49b8-82d9-0112cd932c7f
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2127184558889965	-1.5604114985748001	La 500	La 500, 1 Rue Santeuil, Nantes, Loire-Atlantique 44000, France	{italian-restaurant,italian-food,restaurant}	poi.730144543952	0ae9e0aa-f08c-4dc8-9e3b-91f080893b3c
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2118597751260012	-1.56201550915569998	Ker Breiz	Ker Breiz, 11 rue Héronnière, Nantes, Loire-Atlantique 44000, France	{french-restaurant,french-food,restaurant}	poi.987842515989	bff01208-43a5-4898-abdf-2df02c173b27
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2138087125640027	-1.55337693434620006	De Dannan	De Dannan, 2 rue Kervégan, Nantes, Loire-Atlantique 44000, France	{irish-pub,bar,alcohol,liquor,beer}	poi.111669202798	74542368-d103-456f-86a6-d412bccb3f8d
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2144049999999993	-1.56599599999999994	Café Kleber	Café Kleber, 12 Rue Kléber, Nantes, Loire-Atlantique 44000, France	{restaurant,food}	poi.377957229554	bdf84da2-b942-4455-9578-809d786eab23
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2133451935590003	-1.56291512716299996	Le Graslin de Folie	Le Graslin de Folie, 1 rue Racine, Nantes, Loire-Atlantique 44000, France	{nightclub,club,night-club,disco,bar}	poi.1022202264414	4229f3df-ae7e-4057-8e0e-2d21424b9665
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2110481829690016	-1.57083579404779994	Brasserie Lamoricière	4 Rue Lamoricière, 44100 Nantes, France	{restaurant}	address.5956303122287126	8eae18cd-7a05-4c0b-82f6-32985d97ab5c
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2112452252729966	-1.57090360199110002	Coté Jardin	Coté Jardin, Nantes, Loire-Atlantique 44100, France	{restaurant}	poi.446676678267	96b41366-39fc-4991-8589-f95dd790f417
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2119092010499983	-1.5596725389185	La Trinquette	La Trinquette, 3 Quai de la Fosse, Nantes, Loire-Atlantique 44000, France	{bar}	poi.163208816299	85620db9-ffc1-41ef-99fb-d318a60b1903
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2148839999999979	-1.55539999999999989	Les Fils À Maman	14 Rue Beauregard, 44000 Nantes, France	{restaurant}	address.3204908964419880	0a17b092-bbe0-47d3-a83a-c76756dae5ec
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2083459999999988	-1.57391199999999998	Le Coin de l'Angle	11 Rue Meuris, 44100 Nantes, France	{restaurant,bar}	address.2566421708430694	804a585c-61b8-49eb-9bb2-89908407e38b
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2150418348860015	-1.56474482857039998	Roberto	Roberto, 6 rue copernic, Nantes, Loire-Atlantique 44000, France	{italian-restaurant,italian-food,restaurant}	poi.197568582892	f54ea91b-0484-4cd7-87e2-e0e7af4c0c48
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2072581305099988	-1.55527253922529995	Le Louis Blanc	Le Louis Blanc, 4 rue Louis Blanc, Nantes, Loire-Atlantique 44200, France	{bar,pub,alcohol,liquor,beer}	poi.1065151929733	1796d65f-fe74-4067-8284-c1fd85e87115
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2200958297379998	-1.54909010396479996	Le Dynamo	Le Dynamo, 91 Rue Maréchal Joffre, Nantes, Loire-Atlantique 44000, France	{bar,pub,alcohol,liquor,beer}	poi.463856501632	551e728a-c688-4892-9347-e66914fc2475
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2154689999999988	-1.553539	Le Bar du Coin	Le Bar du Coin, 21 rue de la Juiverie, Nantes, Loire-Atlantique 44000, France	{bar,pub,alcohol,liquor,beer}	poi.979252594392	44542394-cb07-47c0-9126-8226898d6875
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2163011908779993	-1.55210417309619997	Buck Mulligan's	Buck Mulligan's, 12 rue du Château, Nantes, Loire-Atlantique 44000, France	{bar,alcohol}	poi.936302876229	5ea0a8de-eb29-4729-9483-1c6f8151ed2b
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2148762397940018	-1.55406299018750005	Le Rabelais	Le Rabelais, Rue du Bouffay, Nantes, Loire-Atlantique 44000, France	{bar,pub,alcohol,liquor,beer}	poi.807453949955	518d7a57-ea07-43ac-a1b6-766ec8263be3
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2123501128159972	-1.5602764426722	Le Sur Mesure Graslin 	5 Rue Jean-Jacques Rousseau, 44000 Nantes, France	{bar,beer}	address.1417619346771326	028e2842-3e7f-4d3f-8616-563be73f6859
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2159929999999974	-1.55821600000000005	Les Copains d'Abord	Les Copains d'Abord, Nantes, Loire-Atlantique 44000, France	{french-restaurant,french-food,restaurant}	poi.566935690783	59e3b789-a2c5-4be2-930a-2e9b0ef48f6c
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2129258734190032	-1.56144145628429998	Le Bouche à Oreille	14 Rue Jean-Jacques Rousseau, 44000 Nantes, France	{restaurant}	address.1417619346771326	b732c7fc-4239-4d57-a679-52e53a0305cc
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2126570655539979	-1.56108068534069999	Les Pieds dans le Plat	13 Rue Jean-Jacques Rousseau, 44000 Nantes, France	{restaurant}	address.1417619346771326	1be5b7e3-dc58-4551-83fd-c45ffe910a72
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2047631934750029	-1.56815620489619989	La Conciergerie du Parc	24 Mail Des Chantiers, 44200 Nantes, France	{bar,restaurant}	address.7225427070656630	06b8455e-0633-42fe-8f31-87ace5cd216c
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2091160413099971	-1.56907515942750009	Best burder (Le kebab dégeu)	5 Rue Charles Brunellière, 44100 Nantes, France	{fast-food}	address.8761532749632016	153685ff-2758-459b-9bbc-91fec56a6208
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2147575749550015	-1.5647599734141	O Saumon	3b Rue Copernic, 44000 Nantes, France	{shop}	address.6022487229967950	a212c28f-f8da-4b7e-8302-4a508d34cc8d
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2184930000000023	-1.56551799999999997	Le Bistrot à Gilles	11 Rue De La Bastille, 44000 Nantes, France	{restaurant}	address.1707556743542592	78936977-04a0-444a-a4d0-bafc32da7d37
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2118922215469965	-1.56579924391999992	Café Jul'mar	17 Rue Voltaire, 44000 Nantes, France	{restaurant}	address.1096120699105102	bd099e21-7532-4393-9e97-5ee3f3e54546
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.215779763508003	-1.55269613501799997	Chez Maman	Chez Maman, 2 rue de la Juiveri, Nantes, Loire-Atlantique 44000, France	{french-restaurant,french-food,restaurant}	poi.1065151927927	4e785e95-fa74-473c-8be3-43593c775b72
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2163256961029987	-1.5520158192443001	La Ripaille Burger	La Ripaille Burger, Rue du Château 10, Nantes, Loire-Atlantique 44000, France	{sandwich,fast-food}	poi.1236950615132	f4483562-acf9-4762-8606-a329f35df856
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2156783866790022	-1.55256252036469999	John McByrne	John McByrne, 21 Rue des Petites Écuries, Nantes, Loire-Atlantique 44000, France	{bar,pub,alcohol,liquor,beer}	poi.592705512782	e6232b12-eb57-4bc8-91d3-513d679adf1d
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2118400000000022	-1.56713199999999997	Chez Laure	3 Rue De La Rosière D'artois, 44100 Nantes, France	{home}	address.283040639221222	9fb4b936-3606-46cb-8700-9e2ab704d3b2
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2159456578360022	-1.55255825041520001	Le Barablabla	Le Barablabla, 4 rue des Chapeliers, Nantes, Loire-Atlantique 44000, France	{bar,pub,alcohol,liquor,beer}	poi.549755814474	b5819e4e-0636-44d1-9261-798f8749fa4b
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2158205968179985	-1.55495180476240002	Café Cult'	Café Cult', 2 rue des Carmes, Nantes, Loire-Atlantique 44000, France	{bar,pub,alcohol,liquor,beer}	poi.17179963821	99c10891-150c-4abd-abef-23de8da26791
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2149775356879999	-1.55414067335649997	La Rose Des Sables	La Rose Des Sables, Nantes, Loire-Atlantique 44000, France	{greek-restaurant,greek-food,restaurant}	poi.764504192965	8cb2a737-6f36-417a-b46a-eb3fb7db2a04
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2010177646670002	-1.57333339742689993	Théâtre 100 noms	21 Quai Des Antilles, 44200 Nantes, France	{theatre}	address.3851303467379728	546549a6-fec4-431e-adf4-a3e94395ba34
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2017379999999989	-1.57270799999999999	La Cantine du Voyage	La Cantine du Voyage, 20 quai des Antilles, Nantes, Loire-Atlantique 44200, France	{food-court,fast-food,restaurant,bar}	poi.137439032190	9fde003a-ad96-48e8-b7f3-fa5928b9c25b
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2140545322239973	-1.56254924681169993	Le Corneille	Le Corneille, 24-26 rue Scribe, Nantes, Loire-Atlantique 44000, France	{bar,pub,alcohol,liquor,beer}	poi.730144545821	e70b96b7-45ff-4a07-b037-4cb0af83a075
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2178742805909977	-1.55209760850279999	Lamaccotte	7 Rue Saint-Denis, 44000 Nantes, France	{restaurant}	address.4244988475104214	8f157ecd-3660-4d1a-bcc4-7be1e6c44e68
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2039717465009971	-1.56631188389159992	Les Funambules	83 Boulevard De La Prairie Au Duc, 44200 Nantes, France	{bar,restaurant}	address.8291381410599260	896162be-4235-4878-b8cc-bdb72bc5ee8e
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2077929451490022	-1.55907131328569992	Au Bureau Nantes	Au Bureau Nantes, 10 Quai François Mitterand, Nantes, Loire-Atlantique 44200, France	{sports-bar,sports,bar,alcohol}	poi.609885383670	7d3c8177-d39b-4c67-8399-ae463ba056f9
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2137178939370017	-1.55324800807930008	Le Big Ben	1 Rue Kervégan, 44000 Nantes, France	{bar}	address.3779629666739718	d8e077f0-c254-41fd-a9ed-92da4a7a8965
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2044817855709979	-1.56972952909770003	Chez nous	40 Mail Des Chantiers, 44200 Nantes, France	{home}	address.7225427070656630	4d4ad1e7-a12f-469b-aee7-55d431163cf9
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2153780000000012	-1.54532800000000003	Bar du Lieu Unique	Bar du Lieu Unique, 2 rue de la Biscuiterie, Nantes, Loire-Atlantique 44000, France	{bar,pub,alcohol,liquor,beer}	poi.876173331910	8e293e35-3e8d-4648-b2e7-c8da64d0dcc6
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2154489999999996	-1.54622900000000008	Tour LU	Tour LU, Quai Ferdinand Favre, Nantes, Loire-Atlantique 44000, France	{historic-site,historic,attraction}	poi.257698038242	07e0600e-9c87-4f80-9721-381113f8c300
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.1947924999999984	-1.58184999999999998	Trentemoult	Trentemoult, Quai Marcel Boissard, Rezé, Loire-Atlantique 44400, France	{historic-site,historic,attraction}	poi.1013612293617	4eb16ed7-29bd-4d86-b7fb-c720acbe2efc
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2084333908070022	-1.56963617751810003	Kikko sushi	87 Quai De La Fosse, 44100 Nantes, France	{restaurant}	address.4332108522468184	a9d0b5a7-b2db-46a3-b969-df0e5fd87aee
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2130396485380004	-1.5771883155127	La Table de Yo	42 Rue De La Ville En Bois, 44100 Nantes, France	{restaurant}	address.6754813129708774	0b84f00d-953b-44c0-96de-9b3e3d73011f
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2131699497610029	-1.56066282856130001	L' Entre 2 Verres	3 Rue Rameau, 44000 Nantes, France	{fast-food}	address.3662341850278374	65365d3c-68eb-4334-9f23-61fe6b295312
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2134410746069975	-1.56038826219420002	Le Santeuil	Le Santeuil, 5 rue Santeuil, Nantes, Loire-Atlantique 44000, France	{cocktail-bar,cocktail,bar,alcohol}	poi.549755910683	a8352ad5-2019-44d3-9bb1-66e718242360
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2193309999999968	-1.54264200000000007	Jardin des Plantes	Jardin des Plantes, Jardin des Plantes, Nantes, Loire-Atlantique 44000, France	{botanical-garden,garden,botanical,leisure,gardener}	poi.979252546577	d64144a4-4c57-4e41-838b-6c8f86f85d8e
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2149370994250006	-1.55353070370159996	La Prison du Bouffay	La Prison du Bouffay, Nantes, Loire-Atlantique 44000, France	{restaurant,food}	poi.695784730313	d7efced4-02b1-44f0-bf91-874d53643168
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2150079999999974	-1.55754700000000001	Café du Passage	Café du Passage, 1 Place Félix Fournier, Nantes, Pays de la Loire 44000, France	{cafe,coffee,tea,tea-house}	poi.240518189227	a1c3a6cb-4ae0-4b57-916f-b18a2ca87d30
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2124355512239973	-1.54814689236549996	Les Chants d'Avril	2 Rue Laënnec, 44000 Nantes, France	{restaurant}	address.6979292083825698	b8c18087-350c-43db-9f93-ac74c88c9e0b
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2142989999999969	-1.56321099999999991	Chez Franklin	Chez Franklin, Nantes, Loire-Atlantique 44000, France	{bistro,restaurant}	poi.34359830348	51a228e6-3181-48a1-be66-236ebfa26350
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2079853085489987	-1.57091516177769996	Le Nez Grillé	Le Nez Grillé, Nantes, Loire-Atlantique 44100, France	{steakhouse,steak,restaurant}	poi.326417520822	d496f41e-11bd-417d-bc78-37aedb8d2044
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2183980000000005	-1.55018999999999996	Cathédrale Saint-Pierre-et-Saint-Paul	Cathédrale Saint-Pierre-et-Saint-Paul, Place Saint-Pierre, Nantes, Loire-Atlantique 44000, France	{historic-site,historic,religious-christian}	poi.214748401272	b329cf79-6df7-4e42-993c-8a230108588a
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.1992010000000022	-1.57390300000000005	Grue Titan Grise	Grue Titan Grise, Quai Wilson, Nantes, Loire-Atlantique 44200, France	{historic,attraction}	poi.403727003648	cfc44cbe-6b28-4dbc-a558-7269d7592ec2
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2051310000000015	-1.56972299999999998	Grue Titan Jaune	Grue Titan Jaune, Parc des Chantiers, Nantes, Loire-Atlantique 44200, France	{historic-site,historic,attraction}	poi.532575961361	943e43a1-fbcb-44be-8bf1-5b84c9c3c3ef
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.1961656613970035	-1.58906313984249992	Little Atlantique Brewery	23 Boulevard De Chantenay, 44100 Nantes, France	{bar}	address.923076498282376	59df3ac6-315e-40fc-ab9e-7b04b69bb026
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2181032191810033	-1.55573867210100003	Pickles	Rue Du Marais, 44000 Nantes, France	{restaurant}	address.6280186758506276	5bddb471-d227-42cd-89a7-9369cc8a64c4
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2258720000000025	-1.55438750000000003	Île de Versailles	Île de Versailles, Île de Versailles, Nantes, Loire-Atlantique 44000, France	{garden}	poi.704374689507	b147fe6a-4a46-4288-87b0-707bc7ef2ea4
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2122943992440014	-1.57215051472950007	Marcel et ses madeleines	3 Place Catinat, 44100 Nantes, France	{restaurant}	address.2138198559307842	46f424b7-6722-4fa2-8bda-fb280d80ccaa
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2067836704219985	-1.55478534328429996	Bubar	Bubar, Nantes, Loire-Atlantique 44200, France	{bar,pub,alcohol,liquor,beer}	poi.841813657917	e91cabf5-5568-4135-a7c2-f53a007d10c9
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2060761391229988	-1.5564833288308999	180g	180g, Nantes, Loire-Atlantique 44200, France	{pizza,pizza-parlor,restaurant}	poi.274878013681	20a1d121-d813-43c7-b087-e905a8dafbaa
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2129151736779988	-1.5617363278934	Shalimar	Shalimar, 17 Rue Jean-Jacques Rousseau, Nantes, Loire-Atlantique 44000, France	{indian-restaurant,indian-food,restaurant}	poi.592705524080	f1dcc921-7742-4abb-9224-9df706b7a1eb
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2208856820150018	-1.55336890406739991	Le Bateau Lavoir	Le Bateau Lavoir, 9 quai Ceineray, Nantes, Loire-Atlantique 44000, France	{biergarten,brewery,bar,alcohol}	poi.412316898066	8e68e54f-81bd-4e6d-b765-98d74000e94a
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2193060000000031	-1.55908399999999991	Ariana	28 Rue Léon Jamin, 44000 Nantes, France	{restaurant}	address.1058693916236012	bb644a4e-4369-48fb-89e7-bcdfe5dd8cf3
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2146227540750019	-1.56353224733859997	Vincent Guerlais	Vincent Guerlais, Nantes, Loire-Atlantique 44000, France	{confectionery,confection,sweets,candy-store,candy,candies,chocolatier,chocolate,craft,shop}	poi.566935744346	172a06e1-4f72-4723-b3a5-d291c40d27ce
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2146559188480026	-1.56294811920709997	Rue Lekain	7 Rue Lekain, 44000 Nantes, France	{bar}	address.2907668753001082	1ff0f85d-3ff0-41f1-9d64-652c04af6f82
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2166420000000002	-1.55309800000000009	Le Couch'Tard	Le Couch'Tard, 6 rue de Briord, Nantes, Loire-Atlantique 44000, France	{kebab,fast-food}	poi.25769871932	9693b387-d635-47f2-9593-fbbde7e26286
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2135567986089981	-1.55366821221000007	The Green Sheep	6 Rue Bon Secours, 44000 Nantes, France	{bar,beer}	address.7502420625921444	1b36189b-6c1c-4690-85de-9163d5224fd1
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2167903695589999	-1.54659820661260006	Brady's Irish Pub	Brady's Irish Pub, Nantes, Loire-Atlantique 44000, France	{bar,pub,alcohol,liquor,beer}	poi.120259148825	6df8b565-467d-4fcc-af2c-8a179eb74377
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2172509686930013	-1.5453872281904999	Les Fleurs du Malt	Les Fleurs du Malt, Nantes, Loire-Atlantique 44000, France	{beer-bar,bar,alcohol,beer}	poi.249108207754	db1c8d57-b7b4-466d-ba71-8773eef3a2f0
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2068175860229999	-1.56384830661499996	Le Point Bar	Le Point Bar, Nantes, Loire-Atlantique 44200, France	{bar,pub,alcohol,liquor,beer}	poi.712964621261	8644aa96-d3b9-466c-a249-79357d88fe78
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.215325	-1.55236900000000011	La Mangeoire (fermé)	16 Rue Des Petites Écuries, 44000 Nantes, France	{restaurant}	address.3798872670512902	06b8a1cd-7556-4fc8-a672-9cb5ec2c1d33
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2158898295599982	-1.55231471729890003	Le P'ti Zinc	10 Rue De L'émery, 44000 Nantes, France	{bar}	address.1814641297934584	bf9c03b6-2f0c-4a3a-aca5-4890a4fd73a7
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2159065647290035	-1.55211619056110006	Le Patio'nnément	Le Patio'nnément, 8 rue Emery, Nantes, Loire-Atlantique 44000, France	{french-restaurant,french-food,restaurant}	poi.137439040384	15ef25a4-bafa-41aa-9113-a39d77cf0240
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2118520000000004	-1.56460599999999994	Imagine	12 Rue Gresset, 44000 Nantes, France	{cross}	address.5445266059750864	49973901-0df8-4b57-adff-afc5d08de68e
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.204194969932999	-1.54619775428159989	Wattignies Social Club	13 Boulevard Des Martyrs Nantais De La Résistance, 44200 Nantes, France	{bar}	address.5234837870238712	0bdf90be-382e-4161-979e-7250f1e2e960
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2072196505179988	-1.55486831614049992	Chez Louisette	1 Rue Louis Blanc, 44200 Nantes, France	{restaurant,bar}	address.7843217783320116	8c6bdd98-2e75-4756-b717-bbc04d01700f
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.217724074670997	-1.55205566200999989	Nota bene	3 Rue Saint-Denis, 44000 Nantes, France	{restaurant}	address.4244988475104214	ac14ab66-a5dc-42ad-8de1-784ba82bb68d
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2116680000000031	-1.57590699999999995	Akeneo	Akeneo HQ, Nantes, Loire-Atlantique 44100, France	{tech-startup,office,building}	poi.1185411010564	260d2a0b-43cb-48aa-931c-07f59228250e
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2161367101629992	-1.54933454476839993	Château des Ducs de Bretagne	Château des Ducs de Bretagne, 4 place Marc Elder, Nantes, Loire-Atlantique 44000, France	{history-museum,history,historical,museum,tourism}	poi.120259136250	d6b12c55-8c7e-42ac-86d4-8a8d34e38231
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2131789689610031	-1.5605670135616001	Le Macallan	Le Macallan, 1 rue Rameau, Nantes, Loire-Atlantique 44000, France	{bar,pub,alcohol,liquor,beer}	poi.833223693871	7c476b92-99e6-4860-b7fb-1c3b7ed8e401
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2098871163129985	-1.57077373330209991	L'industrie Brasserie	L'industrie Brasserie, 2-4 boulevard de Launay, Nantes, Loire-Atlantique 44100, France	{french-restaurant,french-food,restaurant}	poi.51539613483	cafeaa63-5bff-4d5b-931a-334064977f71
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2116105481879984	-1.57573082720310009	La Cantine du Général	La Cantine du Général, 36 Boulevard de Launay, Nantes, Loire-Atlantique 44100, France	{french-restaurant,french-food,restaurant}	poi.1090921705600	eda8253d-3c0e-4104-8cd8-cc09f2b96e6d
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2166327159280002	-1.55254426585600003	La Ribouldingue	La Ribouldingue, 33 rue de Verdun, Nantes, Loire-Atlantique 44000, France	{bar,pub,alcohol,liquor,beer}	poi.575525620874	4861211e-8e9a-4bf1-a693-98a45188de2f
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2148570000000021	-1.5554110000000001	Le Sur Mesure	Le Sur Mesure, 18 rue Beauregard, Nantes, Loire-Atlantique 44000, France	{bar,pub,alcohol,liquor,beer}	poi.481036345667	54024f07-f2b6-4209-bf8f-7b93e16187bd
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2193177955239989	-1.55485806527049997	Le Sauvage	12 Rue Léon Blum, 44000 Nantes, France	{bar}	address.3646013244699222	a6c01697-51ad-46ff-9068-6e223d289689
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2108218404439981	-1.54949377034199998	L'Atelier d'Alain	L'Atelier d'Alain, Rue des Olivettes, Nantes, Loire-Atlantique 44000, France	{french-restaurant,french-food,restaurant}	poi.798864012595	3716faa8-53ac-4b2c-aad0-a05bbdc84d6b
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2048158837810021	-1.56785440366100004	Dose de sens	16 Mail Des Chantiers, 44200 Nantes, France	{shop}	address.7225427070656630	68ac87b8-98cc-44af-b807-9bab21115044
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2151451939460003	-1.55311547422680007	Chez Remy	2 Rue De La Bâclerie, 44000 Nantes, France	{restaurant}	address.6624268455883532	b9080f42-7ded-4a11-94d2-a420472e3042
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2157163627829988	-1.55241800806110009	Casa Pépé	30 Rue Des Petites Écuries, 44000 Nantes, France	{restaurant}	address.3798872670512902	e2fd88a4-e95f-45f2-bc44-c50812829af9
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2180299388179989	-1.55173603965689999	Gigg's Irish Pub	Gigg's Irish Pub, Place Saint Pierre, Nantes, Loire-Atlantique 44000, France	{bar,alcohol}	poi.670014912767	a7703f64-91a6-4fa8-b6d9-ffeab5062cba
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2122023134919999	-1.56178099454539998	Le Cambronne	Le Cambronne, 6 Rue L'Heronniere, Nantes, Loire-Atlantique 44000, France	{french-restaurant,french-food,restaurant}	poi.1125281439415	7d9b3614-05f6-4111-84bb-d66865f05b25
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2202978823349966	-1.54957874070310009	La Maison Café	La Maison Café, 4 rue Lebrun, Nantes, Loire-Atlantique 44000, France	{bar,pub,alcohol,liquor,beer}	poi.274877924583	756f55bd-3566-47b9-bc8e-7b66b00f72fa
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2124687554340028	-1.56019723695540002	Coque	6 Rue Jean-Jacques Rousseau, 44000 Nantes, France	{restaurant}	address.1417619346771326	fd3ac475-b9fa-4197-8a21-77152c0f093c
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2151081910609989	-1.55296264850799992	Le Perrok	Le Perrok, Nantes, Loire-Atlantique 44000, France	{bar,pub,alcohol,liquor,beer}	poi.566935734225	eae6d57a-9ad9-4aad-91d1-c04eefa7ee15
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2144745000000015	-1.55834500000000009	Place Royale	Place Royale, Place Royale, Nantes, Loire-Atlantique 44000, France	{attraction}	poi.231928276323	331e11d0-6b3a-427b-8d1c-de25cc8a0eaa
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2135655000000014	-1.56222949999999994	théâtre Graslin	théâtre Graslin, Place Graslin, Nantes, Loire-Atlantique 44000, France	{attraction}	poi.1065151908207	d3841f63-9735-45f9-9a54-08402b5f31d8
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2129509255319988	-1.55628772597209997	Le Chat noir	13 Allée Duguay Trouin, 44000 Nantes, France	{bar}	address.324052469583700	a93a643c-1f88-4a94-9433-7321af970404
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2049724999999967	-1.56352050000000009	Stereolux	Stereolux, 4 boulevard Léon Bureau, Nantes, Loire-Atlantique 44200, France	{concert-hall,music}	poi.661424987812	3dc29d52-e181-4d72-b50c-74e3da6cb096
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2005960803990021	-1.57362382176300009	Le Ferrailleur	Le Ferrailleur, Quai des Antilles, Nantes, Loire-Atlantique 44200, France	{bar,pub,alcohol,liquor,beer,music}	poi.463856522180	519e7817-4d5d-4288-a0e8-4bb3bc8d890f
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2172449999999984	-1.55842799999999992	Tour Bretagne	Tour Bretagne, Place de Bretagne, Nantes, Loire-Atlantique 44000, France	{business,service,building}	poi.17179871864	9d24d0a5-5fd3-4663-9f67-a9488e44c07d
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2127453572489983	-1.56088267104799994	Au Coup de Canon	Au Coup de Canon, 12 Rue Jean Jacques Rousseau, Nantes, Loire-Atlantique 44000, France	{wine-bar,wine,bar,alcohol}	poi.541165918498	78a9cbd0-a721-4911-890a-88e32657c7f6
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.2158640000000034	-1.56550900000000004	Coloc avec JJ	11 Boulevard Gabriel Guist'hau, 44000 Nantes, France	{home}	address.4543667695117430	dcf6b602-faad-471f-a0c1-429ce4ac05e6
fe930ee0-272f-4430-966f-61d4ae25bde8	\N	47.211994397456003	-1.56180521671239991	Le Melocotton	Le Melocotton, 9 Rue de l'Héronnière, Nantes, Loire-Atlantique 44000, France	{bar,pub,alcohol,liquor,beer}	poi.781684145919	6c346edc-b615-4ac7-8c9f-cf6cc5709aa4
\.


--
-- Name: account account_pkey; Type: CONSTRAINT; Schema: public; Owner: my-maps
--

ALTER TABLE ONLY public.account
    ADD CONSTRAINT account_pkey PRIMARY KEY ("accountId");


--
-- Name: account account_username_key; Type: CONSTRAINT; Schema: public; Owner: my-maps
--

ALTER TABLE ONLY public.account
    ADD CONSTRAINT account_username_key UNIQUE (username);


--
-- Name: cartographer cartographer_pkey; Type: CONSTRAINT; Schema: public; Owner: my-maps
--

ALTER TABLE ONLY public.cartographer
    ADD CONSTRAINT cartographer_pkey PRIMARY KEY (username);


--
-- Name: category category_pkey; Type: CONSTRAINT; Schema: public; Owner: my-maps
--

ALTER TABLE ONLY public.category
    ADD CONSTRAINT category_pkey PRIMARY KEY (code);


--
-- Name: doctrine_migration_versions doctrine_migration_versions_pkey; Type: CONSTRAINT; Schema: public; Owner: my-maps
--

ALTER TABLE ONLY public.doctrine_migration_versions
    ADD CONSTRAINT doctrine_migration_versions_pkey PRIMARY KEY (version);


--
-- Name: map map_pkey; Type: CONSTRAINT; Schema: public; Owner: my-maps
--

ALTER TABLE ONLY public.map
    ADD CONSTRAINT map_pkey PRIMARY KEY ("mapId");


--
-- Name: marker marker_pkey; Type: CONSTRAINT; Schema: public; Owner: my-maps
--

ALTER TABLE ONLY public.marker
    ADD CONSTRAINT marker_pkey PRIMARY KEY ("markerId", "mapId");


--
-- Name: marker marker_mapId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: my-maps
--

ALTER TABLE ONLY public.marker
    ADD CONSTRAINT "marker_mapId_fkey" FOREIGN KEY ("mapId") REFERENCES public.map("mapId");


--
-- PostgreSQL database dump complete
--

