import { AfterViewInit, Component, ElementRef, signal, viewChild } from '@angular/core';
import maplibregl, { LngLatLike } from 'maplibre-gl';
import { environment } from '../../../environments/environment';
import { v4 as UUIDV4 } from 'uuid';
import { JsonPipe } from '@angular/common';
// mapboxgl.accessToken = environment.mapboxKey;

interface Marker {
  id: string;
  mapboxMarker: maplibregl.Marker;

}


@Component({
  selector: 'app-markers-page',
  imports: [
    JsonPipe,
  ],
  templateUrl: './markers-page.component.html',
})
export class MarkersPageComponent implements AfterViewInit{

  divElement = viewChild<ElementRef>('map');
  map = signal<maplibregl.Map | null>(null);

  markers = signal<Marker[]>([]);

  async ngAfterViewInit(){

    await new Promise((resolve) => setTimeout(resolve, 80));

    const element = this.divElement()?.nativeElement;



    const map = new maplibregl.Map({
      container: element, // container id
      style: 'https://demotiles.maplibre.org/style.json', // style URL
      center: [-3.5681583,37.1496995], // starting position [lng, lat]
      zoom: 7, // starting zoom
  });

/*   const marker = new maplibregl.Marker({
    draggable: false,
    color: '#000',
  })
  .setLngLat([-3.5681583,37.1496995])
  .addTo(map);

  marker.on( 'dragend', (event) =>{
    console.log(event);
  }); */

  this.mapListeners(map);
  }

  mapListeners(map: maplibregl.Map){

    map.on('click', (event)=> this.mapClick(event))
    this.map.set(map);

  }


  mapClick(event:maplibregl.MapMouseEvent){

    if( !this.map ) return;

    const map = this.map()!;
    const color = '#xxxxxx'.replace(/x/g, (y) =>
      ((Math.random() * 16) | 0).toString(16)
    );

    const coords = event.lngLat;
    const mapMarker = new maplibregl.Marker({
      color: color
    })
    .setLngLat(coords)
    .addTo(map);

    const newMarker:Marker = {
      id: UUIDV4(),
      mapboxMarker: mapMarker
    }

    //this.markers.set([ newMarker, ...this.markers() ]);
    this.markers.update((markers) => [newMarker, ...markers]);

    console.log(this.markers());

  }

  flyToMarker( lngLat:LngLatLike ){

    if(!this.map()) return;

    this.map()?.flyTo({
      center:lngLat
    })

  }

  deleteMarker( marker:Marker ){

    if( !this.map ) return;
    const map = this.map()!;

    marker.mapboxMarker.remove();

    this.markers.set( this.markers().filter( m => m.id !== marker.id ) );
  }

}
