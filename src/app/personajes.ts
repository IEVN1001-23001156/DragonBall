import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Pipe, PipeTransform } from '@angular/core';
import { DragonballService, IPersonaje } from './dragonball.service';

@Pipe({
  name: 'personajesFilter',
  standalone: true
})
export class PersonajesFilterPipe implements PipeTransform {
  transform(personajes: IPersonaje[], filterBy: string): IPersonaje[] {
    filterBy = filterBy ? filterBy.toLocaleLowerCase() : '';
    return filterBy
      ? personajes.filter(
          (p) =>
            p.name.toLocaleLowerCase().includes(filterBy) ||
            p.race.toLocaleLowerCase().includes(filterBy)
        )
      : personajes;
  }
}

@Component({
  selector: 'app-personajes',
  standalone: true,
  imports: [CommonModule, FormsModule, PersonajesFilterPipe],
  templateUrl: './personajes.html'
})
export class Personajes implements OnInit {
  private servicio = inject(DragonballService);

  listFilter: string = '';
  detalle: any = null;

  personajes: IPersonaje[] = [
    {
      id: 1,
      name: 'Goku',
      ki: '60.000.000',
      maxKi: '90 Septillion',
      race: 'Saiyan',
      gender: 'Male',
      description: 'El protagonista de la serie, un guerrero saiyajin criado en la Tierra que defiende el planeta de amenazas cada vez más poderosas.',
      image: 'https://dragonball-api.com/characters/goku_normal.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 2,
      name: 'Vegeta',
      ki: '54.000.000',
      maxKi: '19.84 Septillion',
      race: 'Saiyan',
      gender: 'Male',
      description: 'Príncipe de los saiyajin, orgulloso y competitivo, que pasó de ser rival a aliado clave de los Guerreros Z.',
      image: 'https://dragonball-api.com/characters/vegeta_normal.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 3,
      name: 'Piccolo',
      ki: '2.000.000',
      maxKi: '500.000.000',
      race: 'Namekian',
      gender: 'Male',
      description: 'Es un namekiano creado en los últimos momentos de vida de su padre, siendo su actual reencarnación.',
      image: 'https://dragonball-api.com/characters/picolo_normal.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 4,
      name: 'Bulma',
      ki: '0',
      maxKi: '0',
      race: 'Human',
      gender: 'Female',
      description: 'Científica brillante y creadora del radar del dragón, acompañante de Goku desde el inicio de su aventura.',
      image: 'https://dragonball-api.com/characters/bulma.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 5,
      name: 'Freezer',
      ki: '530.000',
      maxKi: '120.000.000',
      race: 'Frieza Race',
      gender: 'Male',
      description: 'Freezer es el tirano espacial y el principal antagonista de la saga de Freezer.',
      image: 'https://dragonball-api.com/characters/Freezer.webp',
      affiliation: 'Army of Frieza'
    },
    {
      id: 6,
      name: 'Gohan',
      ki: '45.000.000',
      maxKi: '24 Septillion',
      race: 'Saiyan',
      gender: 'Male',
      description: 'Es uno de los personajes principales de los arcos de Dragon Ball Z, Super y GT.',
      image: 'https://dragonball-api.com/characters/gohan.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 7,
      name: 'Cell',
      ki: '250.000.000',
      maxKi: '5 Billion',
      race: 'Android',
      gender: 'Male',
      description: 'Bioandroide creado por la computadora del Dr. Gero con células de los guerreros más poderosos.',
      image: 'https://dragonball-api.com/characters/celula.webp',
      affiliation: 'Other'
    },
    {
      id: 8,
      name: 'Trunks',
      ki: '15.000.000',
      maxKi: '150.000.000',
      race: 'Saiyan',
      gender: 'Male',
      description: 'Hijo de Vegeta y Bulma, proveniente de una línea temporal futura marcada por los androides.',
      image: 'https://dragonball-api.com/characters/Trunks_Buu_Artwork.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 9,
      name: 'Krillin',
      ki: '75.000',
      maxKi: '1.000.000',
      race: 'Human',
      gender: 'Male',
      description: 'Amigo de la infancia y compañero de entrenamiento de Goku desde la escuela Tortuga.',
      image: 'https://dragonball-api.com/characters/Krilin_Universo7.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 10,
      name: 'Master Roshi',
      ki: '139',
      maxKi: '350',
      race: 'Human',
      gender: 'Male',
      description: 'Maestro de artes marciales conocido como el Dios de las Artes Marciales y creador del Kamehameha.',
      image: 'https://dragonball-api.com/characters/roshi.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 11,
      name: 'Dodoria',
      ki: '20.000',
      maxKi: '22.000',
      race: 'Frieza Race',
      gender: 'Male',
      description: 'Uno de los soldados de mayor confianza y fuerza bruta al servicio de Freezer.',
      image: 'https://dragonball-api.com/characters/dodoria.webp',
      affiliation: 'Army of Frieza'
    },
    {
      id: 12,
      name: 'Zarbon',
      ki: '23.000',
      maxKi: '30.000',
      race: 'Frieza Race',
      gender: 'Male',
      description: 'Asesor y mano derecha de Freezer, capaz de liberar una transformación bestial.',
      image: 'https://dragonball-api.com/characters/zarbon.webp',
      affiliation: 'Army of Frieza'
    },
    {
      id: 13,
      name: 'Dende',
      ki: '3.200',
      maxKi: '10.000',
      race: 'Namekian',
      gender: 'Male',
      description: 'Joven namekiano de Namek que se convierte en el nuevo Kami-sama de la Tierra.',
      image: 'https://dragonball-api.com/characters/Dende_Artwork.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 14,
      name: 'Android 17',
      ki: '250.000.000',
      maxKi: '500.000.000',
      race: 'Android',
      gender: 'Male',
      description: 'Androide creado por el Dr. Gero; guardabosques de una isla y campeón del Torneo del Poder.',
      image: 'https://dragonball-api.com/characters/17_Artwork.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 15,
      name: 'Android 18',
      ki: '240.000.000',
      maxKi: '480.000.000',
      race: 'Android',
      gender: 'Female',
      description: 'Hermana gemela del Androide 17 y esposa de Krillin, con energía ilimitada.',
      image: 'https://dragonball-api.com/characters/Androide_18_Artwork.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 16,
      name: 'Android 16',
      ki: '200.000.000',
      maxKi: '400.000.000',
      race: 'Android',
      gender: 'Male',
      description: 'Androide de gran tamaño y corazón pacífico, amante de la naturaleza y los animales.',
      image: 'https://dragonball-api.com/characters/Androide_16.webp',
      affiliation: 'Other'
    },
    {
      id: 17,
      name: 'Android 19',
      ki: '120.000.000',
      maxKi: '160.000.000',
      race: 'Android',
      gender: 'Male',
      description: 'Androide creado por el Dr. Gero capaz de absorber energía a través de las palmas de sus manos.',
      image: 'https://dragonball-api.com/characters/Android19.webp',
      affiliation: 'Army of Frieza'
    },
    {
      id: 18,
      name: 'Dr. Gero',
      ki: '128.000.000',
      maxKi: '180.000.000',
      race: 'Android',
      gender: 'Male',
      description: 'Científico del Ejército del Listón Rojo que convirtió su propio cuerpo en un androide.',
      image: 'https://dragonball-api.com/characters/Dr._Gero%20nadroide%2020.webp',
      affiliation: 'Army of Frieza'
    },
    {
      id: 19,
      name: 'Raditz',
      ki: '1.200',
      maxKi: '1.500',
      race: 'Saiyan',
      gender: 'Male',
      description: 'Hermano mayor de Goku que llega a la Tierra para reclutarlo en nombre de Freezer.',
      image: 'https://dragonball-api.com/characters/Raditz_artwork_Dokkan.webp',
      affiliation: 'Army of Frieza'
    },
    {
      id: 20,
      name: 'Vegito',
      ki: '100 Billion',
      maxKi: '50 Quintillion',
      race: 'Saiyan',
      gender: 'Male',
      description: 'Fusión de Goku y Vegeta mediante los pendientes Pothala, caracterizada por su enorme poder y seguridad en combate.',
      image: 'https://dragonball-api.com/transformaciones/Vegetto.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 21,
      name: 'Babidi',
      ki: '250',
      maxKi: '500',
      race: 'Majin',
      gender: 'Male',
      description: 'Hechicero malvado hijo de Bibidi, empeñado en liberar a Majin Buu.',
      image: 'https://dragonball-api.com/characters/Babidi_Artwork.webp',
      affiliation: 'Other'
    },
    {
      id: 22,
      name: 'Majin Buu',
      ki: '800.000',
      maxKi: '100 Trillion',
      race: 'Majin',
      gender: 'Male',
      description: 'Es la forma original de Majin-Boo, y la última forma de Boo que aparece en Dragon Ball Z.',
      image: 'https://dragonball-api.com/characters/BuuGordo_Universo7.webp',
      affiliation: 'Other'
    },
    {
      id: 23,
      name: 'Bills',
      ki: '102 Billion',
      maxKi: '100 Septillion',
      race: 'God',
      gender: 'Male',
      description: 'Dios de la Destrucción del Universo 7, encargado de mantener el equilibrio cósmico.',
      image: 'https://dragonball-api.com/characters/Beerus_DBS_Broly_Artwork.webp',
      affiliation: 'Other'
    },
    {
      id: 24,
      name: 'Whis',
      ki: '150 Billion',
      maxKi: '100 Sextillion',
      race: 'Angel',
      gender: 'Male',
      description: 'Ángel guía y maestro de artes marciales de Beerus en el Universo 7.',
      image: 'https://dragonball-api.com/characters/Whis_DBS_Broly_Artwork.webp',
      affiliation: 'Other'
    },
    {
      id: 25,
      name: 'Zeno',
      ki: '500 Quintillion',
      maxKi: '1 Googol',
      race: 'Unknown',
      gender: 'Male',
      description: 'El Rey de Todo, máxima autoridad de los doce universos de Dragon Ball.',
      image: 'https://dragonball-api.com/characters/Zeno_Artwork.webp',
      affiliation: 'Other'
    },
    {
      id: 26,
      name: 'Kaio del norte',
      ki: '3.000',
      maxKi: '3.000',
      race: 'God',
      gender: 'Male',
      description: 'Deidad encargada de supervisar el cuadrante norte del Universo 7 y entrenar a Goku en el Más Allá.',
      image: 'https://dragonball-api.com/characters/Kaio_del_Norte.webp',
      affiliation: 'Other'
    },
    {
      id: 27,
      name: 'Jiren',
      ki: '120 Quintillion',
      maxKi: '200 Quintillion',
      race: 'Unknown',
      gender: 'Male',
      description: 'Guerrero de las Tropas del Orgullo del Universo 11 y uno de los rivales más fuertes del Torneo del Poder.',
      image: 'https://dragonball-api.com/characters/Jiren.webp',
      affiliation: 'Pride Troopers'
    },
    {
      id: 28,
      name: 'Toppo',
      ki: '90 Quintillion',
      maxKi: '150 Quintillion',
      race: 'Unknown',
      gender: 'Male',
      description: 'Líder de las Tropas del Orgullo del Universo 11 y candidato a Dios de la Destrucción.',
      image: 'https://dragonball-api.com/characters/Toppo.webp',
      affiliation: 'Pride Troopers'
    },
    {
      id: 29,
      name: 'Dyspo',
      ki: '60 Quintillion',
      maxKi: '100 Quintillion',
      race: 'Unknown',
      gender: 'Male',
      description: 'Miembro de las Tropas del Orgullo del Universo 11 famoso por su velocidad supersónica.',
      image: 'https://dragonball-api.com/characters/Dispo_render.webp',
      affiliation: 'Pride Troopers'
    },
    {
      id: 30,
      name: 'Grand Priest',
      ki: '100 Sextillion',
      maxKi: '1 Googol',
      race: 'Angel',
      gender: 'Male',
      description: 'Sumo Sacerdote y padre de los ángeles guías, considerado uno de los seres más poderosos del multiverso.',
      image: 'https://dragonball-api.com/characters/Grand%20priest.webp',
      affiliation: 'Other'
    },
    {
      id: 31,
      name: 'Launch',
      ki: '0',
      maxKi: '0',
      race: 'Human',
      gender: 'Female',
      description: 'Acompañante de Goku y Krillin con doble personalidad que cambia de dulce a agresiva al estornudar.',
      image: 'https://dragonball-api.com/characters/Lunch_traje_de_sirvienta_en_el_manga.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 32,
      name: 'Bardock',
      ki: '10.000',
      maxKi: '15.000',
      race: 'Saiyan',
      gender: 'Male',
      description: 'Guerrero saiyajin de clase baja y padre de Goku, quien enfrentó a Freezer para intentar salvar su planeta.',
      image: 'https://dragonball-api.com/characters/Bardock_Artwork.webp',
      affiliation: 'Army of Frieza'
    },
    {
      id: 33,
      name: 'Chi-Chi',
      ki: '130',
      maxKi: '200',
      race: 'Human',
      gender: 'Female',
      description: 'Hija de Ox-Satán y esposa de Goku, enfocada en el bienestar y los estudios de Gohan y Goten.',
      image: 'https://dragonball-api.com/characters/ChiChi_DBS.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 34,
      name: 'Yamcha',
      ki: '1.480',
      maxKi: '2.500',
      race: 'Human',
      gender: 'Male',
      description: 'Artista marcial y antiguo bandido del desierto que entrenó con el Maestro Roshi y acompañó a los Guerreros Z.',
      image: 'https://dragonball-api.com/characters/Final_Yamcha.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 35,
      name: 'Mr. Satan',
      ki: '50',
      maxKi: '100',
      race: 'Human',
      gender: 'Male',
      description: 'Campeón mundial de artes marciales que ganó popularidad pública tras el torneo de Cell y la saga de Majin Buu.',
      image: 'https://dragonball-api.com/characters/Mr_Satan_DBSuper.webp',
      affiliation: 'Other'
    },
    {
      id: 36,
      name: 'Gogeta',
      ki: '100 Billion',
      maxKi: '50 Quintillion',
      race: 'Saiyan',
      gender: 'Male',
      description: 'Fusión de Goku y Vegeta mediante la danza metamoriana, conocida por su gran velocidad y poder en combate.',
      image: 'https://dragonball-api.com/transformaciones/gogeta.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 37,
      name: 'Tenshinhan',
      ki: '1.830',
      maxKi: '15.000.000',
      race: 'Human',
      gender: 'Male',
      description: 'Artista marcial de tres ojos y compañero de entrenamiento de Chaoz, aliado constante de los Guerreros Z.',
      image: 'https://dragonball-api.com/characters/Tenshinhan_Universo7.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 38,
      name: 'Gotenks',
      ki: '50.000.000',
      maxKi: '20 Billion',
      race: 'Saiyan',
      gender: 'Male',
      description: 'Fusión de Goten y Trunks mediante la danza de fusión, caracterizada por su energía y técnicas creativas.',
      image: 'https://dragonball-api.com/characters/Gotenks_Artwork.webp',
      affiliation: 'Z Fighter'
    },
    {
      id: 39,
      name: 'Nail',
      ki: '42.000',
      maxKi: '42.000',
      race: 'Namekian',
      gender: 'Male',
      description: 'El guerrero namekiano más fuerte de Namek y guardián personal del Gran Patriarca.',
      image: 'https://dragonball-api.com/characters/Nail_Artwork.webp',
      affiliation: 'Other'
    },
    {
      id: 40,
      name: 'Kibito-shin',
      ki: '3.000.000.000',
      maxKi: '5.000.000.000',
      race: 'God',
      gender: 'Male',
      description: 'Fusión Pothala entre el Supremo Kaiosama Shin y su asistente Kibito.',
      image: 'https://dragonball-api.com/characters/Kibito_shin_Artwork.webp',
      affiliation: 'Other'
    }
  ];

  ngOnInit(): void {
    this.servicio.getPersonajes(1000).subscribe({
      next: (data) => {
        const lista = Array.isArray(data) ? data : (data.items || []);
        if (lista.length > 0) {
          this.personajes = lista;
        }
      },
      error: (err) => {
        console.error('Error al consultar la API:', err);
      }
    });
  }

  verDetalle(p: IPersonaje): void {
    this.detalle = p;
    this.servicio.getPersonajeDetalle(p.id).subscribe({
      next: (res) => {
        if (res) {
          this.detalle = res;
        }
      },
      error: () => {}
    });
  }

  cerrarDetalle(): void {
    this.detalle = null;
  }
}