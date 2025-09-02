import { AfterViewInit, Component, ElementRef, input, signal, viewChild } from '@angular/core';
import maplibregl from 'maplibre-gl';

/*
width 100%
height 260
coords
central marker
*/


@Component({
  selector: 'app-mini-maps',
  imports: [],
  templateUrl: './mini-maps.component.html',
  styles: `
    div {
      width: 100%;
      height: 260px;
    }
  `
})
export class MiniMapsComponent implements AfterViewInit {

  divElement = viewChild<ElementRef>('map');
  map = signal<maplibregl.Map | null>(null);

  lngLat = input.required<{lng:number,lat:number}>();
  zoom = input<number>(14);

  async ngAfterViewInit(){

  await new Promise((resolve) => setTimeout(resolve, 80));

      const element = this.divElement()?.nativeElement;

      const map = new maplibregl.Map({
        container: element, // container id
        style: 'https://demotiles.maplibre.org/style.json', // style URL
        center: this.lngLat(), // starting position [lng, lat]
        zoom: this.zoom(), // starting zoom
        interactive: false,
        pitch: 80,
    });

    new maplibregl.Marker({
      color: '#000'
    })
    .setLngLat( this.lngLat() )
    .addTo(map);
}


}
