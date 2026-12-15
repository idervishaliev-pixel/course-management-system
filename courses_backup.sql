--
-- PostgreSQL database cluster dump
--

\restrict DHbvliojpvUbXv0KzLWcttFfagfb52jVy9VWf4RgtJWOMdULFJPGaIr9fL7Lf8A

SET default_transaction_read_only = off;

SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;

--
-- Roles
--

CREATE ROLE courses_user;
ALTER ROLE courses_user WITH SUPERUSER INHERIT CREATEROLE CREATEDB LOGIN REPLICATION BYPASSRLS PASSWORD 'SCRAM-SHA-256$4096:kPmPVfbrurgrC3e9QEhLmw==$odYm6nH8DYYQB9f8lM1Z9hdpsVK2ocLNqBIJK9EyUuQ=:7sEdrP6WPL8Gr653WLJibqOYKN+y8RLzDgSeXHiTp0g=';

--
-- User Configurations
--








\unrestrict DHbvliojpvUbXv0KzLWcttFfagfb52jVy9VWf4RgtJWOMdULFJPGaIr9fL7Lf8A

--
-- Databases
--

--
-- Database "template1" dump
--

\connect template1

--
-- PostgreSQL database dump
--

\restrict lZXeKLURm2GYUG2aRDUoGvciCEmW7oIGjOoy5k0rLY39pUSI9PMEesbWIzmJIH8

-- Dumped from database version 15.20
-- Dumped by pg_dump version 15.20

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
-- PostgreSQL database dump complete
--

\unrestrict lZXeKLURm2GYUG2aRDUoGvciCEmW7oIGjOoy5k0rLY39pUSI9PMEesbWIzmJIH8

--
-- Database "courses_db" dump
--

--
-- PostgreSQL database dump
--

\restrict UKsY1VCP869ABZgKKwbfhJyihIUaFkA5iDeYoBI43Efv9bWLqSrbTIyJlb4x72E

-- Dumped from database version 15.20
-- Dumped by pg_dump version 15.20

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
-- Name: courses_db; Type: DATABASE; Schema: -; Owner: courses_user
--

CREATE DATABASE courses_db WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'en_US.utf8';


ALTER DATABASE courses_db OWNER TO courses_user;

\unrestrict UKsY1VCP869ABZgKKwbfhJyihIUaFkA5iDeYoBI43Efv9bWLqSrbTIyJlb4x72E
\connect courses_db
\restrict UKsY1VCP869ABZgKKwbfhJyihIUaFkA5iDeYoBI43Efv9bWLqSrbTIyJlb4x72E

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
-- PostgreSQL database dump complete
--

\unrestrict UKsY1VCP869ABZgKKwbfhJyihIUaFkA5iDeYoBI43Efv9bWLqSrbTIyJlb4x72E

--
-- Database "postgres" dump
--

\connect postgres

--
-- PostgreSQL database dump
--

\restrict 2va2ZOrXeBmbg7IqInO8Fa7lPqHj0GMJv0ryU36MThYgH6ceIEgP1jI3mq2Tvfv

-- Dumped from database version 15.20
-- Dumped by pg_dump version 15.20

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
-- PostgreSQL database dump complete
--

\unrestrict 2va2ZOrXeBmbg7IqInO8Fa7lPqHj0GMJv0ryU36MThYgH6ceIEgP1jI3mq2Tvfv

--
-- PostgreSQL database cluster dump complete
--

