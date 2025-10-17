---Tablas Muchos a Muchos
-----1 
---RELACION MUCHOS A MUCHOS ENTRE USUARIOS Y GRUPO

create table usuarios(
	id int,
	nombre varchar(25) not null,
	apellido varchar(25) not null,
	fecha_nacimiento date,
	constraint usuarios_pk primary key(id)
)

insert into usuarios values (1,'Marilyn','Sagñay','05/11/2023'),
							(2,'Romel','Chamba','06/11/2023'),
							(3,'Mario','Guzñay','05/11/2023'),
							(4,'Johann','Domo','07/11/2023'),
							(5,'Monserrate','Vera','05/11/2023'),
							(6,'Lucio','Vargas','05/11/2023'),
							(7,'Martín','Arizaga','05/11/2023'),
							(8,'Fricson','Erazo','05/11/2023'),
							(9,'Jairo','Obando','05/11/2023'),
							(10,'Berni','Tomalá','05/11/2023');
							
create table grupo(
	id int,
	nombre varchar(25) not null,
	descripcion varchar(75) not null,
	fecha_creacion date,
	constraint grupo_pk primary key(id)
)
insert into grupo values (1,'Maternal 1','Grupo de maternal matutino','03/08/2020'),
						 (2,'Maternal 2','Grupo de maternal vepertino','03/08/2020'),
						 (3,'Maternal 3','Grupo de maternal nocturno','03/08/2020'),
						 (4,'Incial 1 ','Grupo de inicial matutino','03/15/2021'),
						 (5,'Incial 2','Grupo de  inicial vespertino','03/15/2021'),
						 (6,'Incial 3','Grupo de  inicial  nocturno','03/15/2021'),
						 (7,'Incial intensivo','Grupo de inicial días sabados','03/15/2021'),
						 (8,'Maternal intensivo 1','Grupo de maternal matutino días sabados','03/15/2022'),
						 (9,'Maternal intensivo 2','Grupo de maternal vespertino días sabados','03/15/2022'),
						 (10,'Maternal intensivo 3','Grupo de maternal nocturno días sabados','03/15/2022');

create table usuario_grupo(
	us_id int not null,
	gr_id int not null,
	constraint usuario_fk foreign key(us_id)references usuarios(id),
	constraint grupo_fk foreign key(gr_id)references grupo(id)
)
insert into usuario_grupo values (1,8),
								 (2,3),
								 (3,8),
								 (4,9),
								 (5,1),
								 (6,2),
								 (7,8),
								 (8,8),
								 (9,10),
								 (10,1);
								 
select * from usuarios
select * from grupo
select * from usuario_grupo

--Consulta 1
select us.nombre, gr.nombre from usuarios us, grupo gr, usuario_grupo ug
where us.id=ug.us_id
and gr.id=ug.gr_id

select nombre from usuarios
where id IN(SELECT us_id from usuario_grupo where gr_id=1)

select gr.nombre, count(ug.us_id) from grupo gr, usuario_grupo ug
where gr.id=ug.gr_id
group by gr.nombre

--Consulta 2
select gr.nombre, us.nombre from usuarios us, grupo gr, usuario_grupo ug
where us.id=ug.us_id
and gr.id=ug.gr_id
and gr.nombre like'%intensivo%'

select nombre from usuarios
where id IN(SELECT us_id from usuario_grupo where gr_id=2)

select gr.nombre, max(ug.us_id)from grupo gr, usuario_grupo ug
where gr.id=ug.gr_id
group by gr.nombre

--Consulta 3
select us.nombre, gr.fecha_creacion from usuarios us, grupo gr, usuario_grupo ug
where us.id=ug.us_id
and gr.id=ug.gr_id
and gr.fecha_creacion between '2020/03/08' and '2022/03/08'

select nombre from usuarios
where id IN(SELECT us_id from usuario_grupo where gr_id=3)

select gr.descripcion, count(ug.us_id)from grupo gr, usuario_grupo ug
where gr.id=ug.gr_id
and gr.descripcion like'%matutino%'
group by gr.descripcion	 
								 
------2------------
--RELACION MUCHOS A MUCHOS HABITACIONES Y HUESPEDES
create table habitaciones(
	habitacion_numero int,
	precio_por_noche decimal not null,
	piso int not null,
	max_personas int,
	constraint habitaciones_pk primary key(habitacion_numero)
)
 insert into habitaciones values (1,40.0,4,4),
 								 (2,20.0,4,2),
								 (3,40.0,4,4),
								 (4,40.0,3,4),
								 (5,20.0,3,2),
								 (6,20.0,3,2),
								 (7,20.0,2,2),
								 (8,20.0,2,2),
								 (9,20.0,2,2),
								 (10,15.0,1,1),
								 (11,15.0,1,1),
								 (12,15.0,1,1);
								 
create table huespedes(
	id int,
	nombres varchar(45) not null,
	apellidos varchar(45) not null,
	telefono char(10),
	correo varchar(45),
	direccion varchar(45),
	ciudad varchar(45),
	pais varchar(45),
	constraint huespedes_pk primary key(id)
)
insert into huespedes values    (1,'Ricardo','Montero',0980658774,'Ricmontero@gmail.com'),
								(2,'Sofía','Martinez',09887563205,'Sofimar@gmail.com'),
								(3,'Yamilteh','Guami',0998763298,'YAMGUAM@gmail.com'),
								(4,'Esther','Contreras',0995783602,'Esthcontro@gmail.com'),
								(5,'Wiliam','Mantilla',09858796320,'wmANTILLA@gmail.com'),
								(6,'Carmen','Noguera',0995876321,'Cnoguera@gmail.com'),
								(7,'Anika','Jimenez',0978965432,'AniJimenez@gmail.com'),
								(8,'Belen','Orejuela',0996365748,'BOrejuela@gmail.com'),
								(9,'Diana','Monroy',0987963214,'DianaMroy@gmail.com'),
								(10,'Bryan','Moncada',0986325741,'BrMoncada@gmail.com');
												
create table reservas(
	inicio_fecha date,
	fin_fecha date,
	habitacion int not null,
	huesped_id int not null,
	constraint habitaciones_fk foreign key(habitacion) references habitaciones(habitacion_numero),
	constraint huespedes_fk foreign key(huesped_id) references huespedes(id)
)								
insert into reservas values ('05/11/2023','05/12/2023',2,10),
						    ('05/11/2023','05/12/2023',2,9),
							('06/22/2023','06/23/2023',1,1),
							('06/22/2023','06/23/2023',1,2),
							('06/22/2023','06/23/2023',1,3),
							('06/22/2023','06/23/2023',1,4),
							('01/01/2023','01/02/2023',12,5),
							('08/11/2023','08/12/2023',11,6),
							('05/11/2023','05/12/2023',10,7),
							('05/11/2023','05/12/2023',9,8);

select * from habitaciones
select * from huespedes
select * from reservas

--Consulta 1
select ha.habitacion_numero, hu.nombres, hu.apellidos from habitaciones ha, huespedes hu, reservas re
where ha.habitacion_numero=re.habitacion
and hu.id=re.huesped_id

select  nombres, apellidos from huespedes 
where id IN(SELECT huesped_id from reservas where habitacion=2)

select ha.habitacion_numero, count(re.huesped_id) from habitaciones ha, reservas re
where ha.habitacion_numero=re.habitacion
group by ha.habitacion_numero

--Consulta 2
select ha.habitacion_numero, ha.piso, hu.nombres, hu.apellidos from habitaciones ha, huespedes hu, reservas re
where ha.piso=4
and ha.habitacion_numero=re.habitacion
and hu.id=re.huesped_id

select  nombres, apellidos from huespedes 
where id IN(SELECT huesped_id from reservas where habitacion=3)

select ha.habitacion_numero, AVG(re.huesped_id) from habitaciones ha, reservas re
where ha.habitacion_numero=re.habitacion
group by ha.habitacion_numero

--Consulta3
select ha.habitacion_numero, hu.nombres, hu.apellidos from habitaciones ha, huespedes hu, reservas re
where ha.habitacion_numero=re.habitacion
and hu.id=re.huesped_id

select  nombres, apellidos from huespedes 
where id IN(SELECT huesped_id from reservas where habitacion=4)

select ha.habitacion_numero, SUM(ha.precio_por_noche) from habitaciones ha, reservas re
where ha.habitacion_numero=re.habitacion
group by ha.habitacion_numero

-------------3
--RELACION MUCHOS A MUCHOS MUNICIPIO Y PROYECTOS

create table ciudad(
	id int,
	nombre varchar(45) not null,
	constraint ciudad_pk primary key (id)
) 
insert into ciudad values   (1,'Quito'),
							(2,'Ambato'),
							(3,'Guayaquil'),
							(4,'Machala'),
							(5,'Manta'),
							(6,'Loja'),
							(7,'Otavalo'),
							(8,'Cuenca'),
							(9,'Latacunga'),
							(10,'Tena');

create table municipio(
	id int,
	nombre varchar(45),
	ciudad_id int,
	constraint municipio_pk primary key (id),
	constraint proyecto_municipio_fk foreign key(ciudad_id) references ciudad(id)
)
insert into municipio values (1,'GAD MUNICIPAL QUITO',1),
							 (2,'GAD MUNICIPAL DE CUENCA',8),
							 (3,'GAD MUNICIPALIDAD DE AMBATO',2),
							 (4,'MUNICIPALIDAD DE MACAHALA ',4),
							 (5,'MUNIUCIPIO DE GUAYAQUIL',3),
							 (6,'MUNICIPIO DE OTAVALO',7),
							 (7,'MUNICIPIO DE LOJA',6),
							 (8,'MUNICIPIO DE MANTA',5),
							 (9,'MUNICIPIO DE LATACUNGA',9),
							 (10,'MUNICIPIO DE TENA',10);

create table proyecto(
	id int,
	proyecto varchar(50) not null,
	monto money not null,
	fecha_inicio date,
	fecha_entrega date,
	constraint proyecto_pk primary key(id)
)
insert into proyecto values (1,'Proyectos de Gestión Ambiental',9543.327,'02/10/2022','02/10/2023'),
							(2,'Proyectos en Fomento y Desarrollo Productivo',26553.264,'06/25/2022','08/10/2022'),
							(3,'Proyectos en Cambio Climático',1292.194,'02/01/2021','12/10/2023');
							
create table proyecto_municipio(
	municipio_id int not null,
	proyecto_id int not null,
	constraint municipio_fk foreign key(municipio_id) references municipio(id),
	constraint proyecto_fk foreign key(proyecto_id) references proyecto(id)
)
insert into proyecto_municipio values (5,1),
									  (5,3),
									  (2,1),
									  (1,2),
									  (4,1),
									  (9,2),
									  (10,1),
									  (6,3),
									  (3,1),
									  (7,2);

select * from ciudad
select * from municipio
select * from proyecto
select * from proyecto_municipio

--Consulta 1
select mu.nombre, pr.proyecto from municipio mu, proyecto pr, proyecto_municipio pm
where mu.id=pm.municipio_id
and pr.id=pm.proyecto_id

select proyecto from proyecto
where id In(SELECT proyecto_id FROM proyecto_municipio WHERE municipio_id=1 )

select mu.nombre, count(pm.proyecto_id)from municipio mu, proyecto_municipio pm
where mu.id=pm.municipio_id
group by mu.nombre

--Consulta 2
select mu.nombre, pr.proyecto from municipio mu, proyecto pr, proyecto_municipio pm
where mu.id=pm.municipio_id
and pr.id=pm.proyecto_id
and mu.nombre like '%GAD%'

select mu.nombre, MIN(pm.proyecto_id)from municipio mu, proyecto_municipio pm
where mu.id=pm.municipio_id
group by mu.nombre

--Consulta 3
select mu.nombre, ci.nombre from municipio mu, ciudad ci
where mu.id= ci.id

select proyecto from proyecto
where id In(SELECT proyecto_id FROM proyecto_municipio WHERE municipio_id=3)

select mu.nombre, MAX(pm.proyecto_id)from municipio mu, proyecto_municipio pm
where mu.id=pm.municipio_id
group by mu.nombre