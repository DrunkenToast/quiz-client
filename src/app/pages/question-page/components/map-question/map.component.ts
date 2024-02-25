import {
  AfterContentChecked,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges
} from '@angular/core';
import { CommonModule } from '@angular/common';
import * as L from 'leaflet';

@Component({
  selector: 'app-map-question',
  standalone: true,
  imports: [CommonModule, CommonModule],
  template: `<div class="container" >
    <div #titleParent class="title pulse" *ngIf="readonly"><div class="hidden"  [ngClass]="{'fadeIn': true}">{{question}}</div></div>
      <div class="map" [ngStyle]="{'position': !readonly ? 'block' : 'absolute',  'left': !readonly ? '0' : '-200vw'}">
        <div id="map" style="height: 55vh;"></div>
        <div class="confirm"><button (click)="confirmPlacement()" [disabled]="!marker || hasConfirmed">{{hasConfirmed ? 'Confirmed' : 'Confirm location'}}</button></div>
      </div>
  </div>`,
  styleUrl: './map.component.scss'
})
export class MapComponent implements OnInit {
  @Input()
  public question: string | undefined;
  @Input()
  public readonly: boolean = false;
  @Output()
  public answer: EventEmitter<{ lat: number, long: number }> = new EventEmitter();
  public hasConfirmed: boolean = false;
  map: any;
  marker: any;
  constructor(){
  }

  public answerQuestion(answer: { lat: number, long: number }): void {
    if (this.readonly) {
      return;
    }
    this.answer.emit(answer);
  }

  
  public initMap() {
    this.map = L.map('map').setView([0, 0], 2);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(this.map);

    this.map.on('click', (event: L.LeafletMouseEvent) => {
      this.placeMarker(event.latlng);
    });
  }

  placeMarker(location: L.LatLng) {
    const  hatchMarker = L.icon({
      iconUrl: '/assets/hatch_marker.png',
      iconSize:     [38, 38], // size of the icon
    });
    if (this.marker) {
      this.marker.setLatLng(location);
    } else {
      this.marker = L.marker(location, {
        icon: hatchMarker
      }).addTo(this.map);
    }
  }

  confirmPlacement() {
    if (this.marker) {
      const latLong = this.marker.getLatLng();
      this.answerQuestion({lat: latLong.lat, long: latLong.lng})
      this.hasConfirmed = true;
    }
  }
  ngOnInit() {
    setTimeout(() => {
      this.initMap();
    }, 1000)
  }
}