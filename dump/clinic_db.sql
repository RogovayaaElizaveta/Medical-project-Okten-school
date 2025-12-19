
-- PostgreSQL database dump
--

\restrict Hptbmg669w0L0fyuWkWC7bkFxfd9vi3moxWZ4aMyUSghLHgE1QThVUg5EzZ5WIF

-- Dumped from database version 17.7 (bdc8956)
-- Dumped by pg_dump version 17.7 (Homebrew)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: Role; Type: TYPE; Schema: public; Owner: neondb_owner
--

CREATE TYPE public."Role" AS ENUM (
    'ADMIN',
    'USER'
);


ALTER TYPE public."Role" OWNER TO neondb_owner;

--
-- Name: TokenType; Type: TYPE; Schema: public; Owner: neondb_owner
--

CREATE TYPE public."TokenType" AS ENUM (
    'ACCESS',
    'REFRESH',
    'PASSWORD_RESET'
);


ALTER TYPE public."TokenType" OWNER TO neondb_owner;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: Clinic; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public."Clinic" (
    id text NOT NULL,
    name text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Clinic" OWNER TO neondb_owner;

--
-- Name: Doctor; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public."Doctor" (
    id text NOT NULL,
    "firstName" text NOT NULL,
    "lastName" text NOT NULL,
    email text NOT NULL,
    phone text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Doctor" OWNER TO neondb_owner;

--
-- Name: DoctorOnClinic; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public."DoctorOnClinic" (
    "doctorId" text NOT NULL,
    "clinicId" text NOT NULL
);


ALTER TABLE public."DoctorOnClinic" OWNER TO neondb_owner;

--
-- Name: DoctorOnService; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public."DoctorOnService" (
    "doctorId" text NOT NULL,
    "serviceId" text NOT NULL
);


ALTER TABLE public."DoctorOnService" OWNER TO neondb_owner;

--
-- Name: Service; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public."Service" (
    id text NOT NULL,
    name text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Service" OWNER TO neondb_owner;

--
-- Name: Token; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public."Token" (
    id text NOT NULL,
    token text NOT NULL,
    type public."TokenType" NOT NULL,
    "userId" text NOT NULL,
    "expiresAt" timestamp(3) without time zone NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."Token" OWNER TO neondb_owner;

--
-- Name: User; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public."User" (
    id text NOT NULL,
    email text NOT NULL,
    password text NOT NULL,
    role public."Role" DEFAULT 'USER'::public."Role" NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."User" OWNER TO neondb_owner;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO neondb_owner;

--
-- Data for Name: Clinic; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public."Clinic" (id, name, "createdAt", "updatedAt") FROM stdin;
0a4a0bab-62ba-4958-aa5f-e39c9631552e	Kyiv Vertebrology Clinic	2025-12-17 21:34:41.729	2025-12-17 21:34:41.729
d7a033fa-6de9-405a-aeb9-8836ace3ea64	Kyiv General Clinic	2025-12-17 21:34:41.729	2025-12-17 21:34:41.729
e9cb2c1e-a055-408a-bafd-9407d641863a	Kyiv Dental Clinic	2025-12-17 21:34:41.729	2025-12-17 21:34:41.729
\.


--
-- Data for Name: Doctor; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public."Doctor" (id, "firstName", "lastName", email, phone, "createdAt", "updatedAt") FROM stdin;
68bd3177-af2a-4c33-946b-d31a167f17c4	John	Doe	john@doctor.com	+380991112233	2025-12-17 21:34:42.082	2025-12-17 21:34:42.082
75f1a22c-4f75-4668-ba5f-0df8b1025c2f	Jane	Smith	jane@doctor.com	+380992223344	2025-12-17 21:34:42.435	2025-12-17 21:34:42.435
\.


--
-- Data for Name: DoctorOnClinic; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public."DoctorOnClinic" ("doctorId", "clinicId") FROM stdin;
68bd3177-af2a-4c33-946b-d31a167f17c4	0a4a0bab-62ba-4958-aa5f-e39c9631552e
68bd3177-af2a-4c33-946b-d31a167f17c4	d7a033fa-6de9-405a-aeb9-8836ace3ea64
75f1a22c-4f75-4668-ba5f-0df8b1025c2f	e9cb2c1e-a055-408a-bafd-9407d641863a
\.


--
-- Data for Name: DoctorOnService; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public."DoctorOnService" ("doctorId", "serviceId") FROM stdin;
68bd3177-af2a-4c33-946b-d31a167f17c4	1cc19c3a-a898-4461-93cd-8def1f3ff0f1
68bd3177-af2a-4c33-946b-d31a167f17c4	fffb146d-8e06-4b1d-b011-a559f3b67390
75f1a22c-4f75-4668-ba5f-0df8b1025c2f	8e92fde1-d746-422f-9354-0bc124f13b8c
\.


--
-- Data for Name: Service; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public."Service" (id, name, "createdAt", "updatedAt") FROM stdin;
c114639c-340e-43dc-99c9-7ba249daadfb	Traumatology	2025-12-17 21:34:41.33	2025-12-17 21:34:41.33
fffb146d-8e06-4b1d-b011-a559f3b67390	Therapy	2025-12-17 21:34:41.33	2025-12-17 21:34:41.33
1cc19c3a-a898-4461-93cd-8def1f3ff0f1	Vertebrology	2025-12-17 21:34:41.33	2025-12-17 21:34:41.33
8e92fde1-d746-422f-9354-0bc124f13b8c	Dentistry	2025-12-17 21:34:41.33	2025-12-17 21:34:41.33
\.


--
-- Data for Name: Token; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public."Token" (id, token, type, "userId", "expiresAt", "createdAt") FROM stdin;
c893e716-eea6-4fe8-b24c-70845daefab4	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI3NDVkNWUzYi0yYmIyLTRlMDItYWNlNS1mZjVjZWFiNWFiY2QiLCJ0eXBlIjoiUkVGUkVTSCIsImlhdCI6MTc2NjAxMDQ1MiwiZXhwIjoxNzY2NjE1MjUyfQ.XyGwHuDC8RXZ-e6A304v5ywsXO08SvHpqnEI45ir7Yo	REFRESH	745d5e3b-2bb2-4e02-ace5-ff5ceab5abcd	2025-12-24 22:27:32.148	2025-12-17 22:27:32.151
\.


--
-- Data for Name: User; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public."User" (id, email, password, role, "createdAt", "updatedAt") FROM stdin;
9c9d9e0e-06fd-4323-9f19-59167fa85bc1	admin@clinic.com	$2b$10$qYODLO/gKfPGoBYO41vrAuJqw8Rb1TYb5xGoeXH5Z0xgEGTXaXsNq	ADMIN	2025-12-17 21:34:40.974	2025-12-17 21:34:40.974
745d5e3b-2bb2-4e02-ace5-ff5ceab5abcd	user1@test.com	$2b$10$z6PrKGpaFbDe0m5nMOK0Qe0qX4PJD4A.AqBjFSx6Ii..aPZk3.vRa	USER	2025-12-17 22:22:30.536	2025-12-17 22:22:30.536
\.


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
1faac93a-6b76-45c5-9f9e-08d52c7fd165	841cc8770c7e641c143b2627d4a4018fe5ea499c8a910080749f768b04a45ead	2025-12-17 20:15:47.457997+00	20251217201546_init	\N	\N	2025-12-17 20:15:47.202216+00	1
9e1fbad7-5163-4057-9d2a-908347ce408c	9c2c91dd00cf816d08fc31212a42c8667dd3ad345c80f9d79d52dffbf9e961a5	2025-12-17 21:34:00.480237+00	20251217213400_init	\N	\N	2025-12-17 21:34:00.247335+00	1
\.


--
-- Name: Clinic Clinic_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public."Clinic"
    ADD CONSTRAINT "Clinic_pkey" PRIMARY KEY (id);


--
-- Name: DoctorOnClinic DoctorOnClinic_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public."DoctorOnClinic"
    ADD CONSTRAINT "DoctorOnClinic_pkey" PRIMARY KEY ("doctorId", "clinicId");


--
-- Name: DoctorOnService DoctorOnService_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public."DoctorOnService"
    ADD CONSTRAINT "DoctorOnService_pkey" PRIMARY KEY ("doctorId", "serviceId");


--
-- Name: Doctor Doctor_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public."Doctor"
    ADD CONSTRAINT "Doctor_pkey" PRIMARY KEY (id);


--
-- Name: Service Service_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public."Service"
    ADD CONSTRAINT "Service_pkey" PRIMARY KEY (id);


--
-- Name: Token Token_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public."Token"
    ADD CONSTRAINT "Token_pkey" PRIMARY KEY (id);


--
-- Name: User User_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public."User"
    ADD CONSTRAINT "User_pkey" PRIMARY KEY (id);


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: Clinic_name_key; Type: INDEX; Schema: public; Owner: neondb_owner
--

CREATE UNIQUE INDEX "Clinic_name_key" ON public."Clinic" USING btree (name);


--
-- Name: Doctor_email_key; Type: INDEX; Schema: public; Owner: neondb_owner
--

CREATE UNIQUE INDEX "Doctor_email_key" ON public."Doctor" USING btree (email);


--
-- Name: Service_name_key; Type: INDEX; Schema: public; Owner: neondb_owner
--

CREATE UNIQUE INDEX "Service_name_key" ON public."Service" USING btree (name);


--
-- Name: Token_token_key; Type: INDEX; Schema: public; Owner: neondb_owner
--

CREATE UNIQUE INDEX "Token_token_key" ON public."Token" USING btree (token);


--
-- Name: User_email_key; Type: INDEX; Schema: public; Owner: neondb_owner
--

CREATE UNIQUE INDEX "User_email_key" ON public."User" USING btree (email);


--
-- Name: DoctorOnClinic DoctorOnClinic_clinicId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public."DoctorOnClinic"
    ADD CONSTRAINT "DoctorOnClinic_clinicId_fkey" FOREIGN KEY ("clinicId") REFERENCES public."Clinic"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: DoctorOnClinic DoctorOnClinic_doctorId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public."DoctorOnClinic"
    ADD CONSTRAINT "DoctorOnClinic_doctorId_fkey" FOREIGN KEY ("doctorId") REFERENCES public."Doctor"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: DoctorOnService DoctorOnService_doctorId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public."DoctorOnService"
    ADD CONSTRAINT "DoctorOnService_doctorId_fkey" FOREIGN KEY ("doctorId") REFERENCES public."Doctor"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: DoctorOnService DoctorOnService_serviceId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public."DoctorOnService"
    ADD CONSTRAINT "DoctorOnService_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES public."Service"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Token Token_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public."Token"
    ADD CONSTRAINT "Token_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: DEFAULT PRIVILEGES FOR SEQUENCES; Type: DEFAULT ACL; Schema: public; Owner: cloud_admin
--

ALTER DEFAULT PRIVILEGES FOR ROLE cloud_admin IN SCHEMA public GRANT ALL ON SEQUENCES TO neon_superuser WITH GRANT OPTION;


--
-- Name: DEFAULT PRIVILEGES FOR TABLES; Type: DEFAULT ACL; Schema: public; Owner: cloud_admin
--

ALTER DEFAULT PRIVILEGES FOR ROLE cloud_admin IN SCHEMA public GRANT ALL ON TABLES TO neon_superuser WITH GRANT OPTION;


--
-- PostgreSQL database dump complete
--

\unrestrict Hptbmg669w0L0fyuWkWC7bkFxfd9vi3moxWZ4aMyUSghLHgE1QThVUg5EzZ5WIF

