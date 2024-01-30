import {AfterContentChecked, Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ng2FittextModule } from 'ng2-fittext';
import * as L from 'leaflet';

@Component({
  selector: 'app-map-question',
  standalone: true,
  imports: [CommonModule, Ng2FittextModule, CommonModule],
  template: `<div class="container" >
    <div #titleParent class="title pulse"><div class="hidden"  [ngClass]="{'fadeIn': showQuestion}" [fittext]="true" [container]="titleParent" [modelToWatch]="showQuestion">{{question}}</div></div>
      <div class="spacer"></div>
      <div class="map">
        <div id="map" style="height: 400px;"></div>
        <div class="confirm"><button (click)="confirmPlacement()" [disabled]="!marker">Confirm Placement</button></div>
      </div>
  </div>`,
  styleUrl: './map.component.scss'
})
export class MapComponent implements AfterContentChecked, OnInit {
  public showQuestion: boolean = false;
  @Input()
  public question: string | undefined;

  @Input()
  public readonly: boolean = false;

  @Output()
  public answer: EventEmitter<{ lat: number, long: number }> = new EventEmitter();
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
    this.map = L.map('map').setView([50.8795889, 4.7009319], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(this.map);

    this.map.on('click', (event: L.LeafletMouseEvent) => {
      this.placeMarker(event.latlng);
    });
  }

  placeMarker(location: L.LatLng) {
    if (this.marker) {
      this.marker.setLatLng(location);
      console.log({lat: location.lat, long: location.lng});
    } else {
      this.marker = L.marker(location).addTo(this.map);
    }
  }

  confirmPlacement() {
    if (this.marker) {
      const latLong = this.marker.getLatLng();
      console.log({lat: latLong.lat, long: latLong.lng});
      this.answerQuestion({lat: latLong.lat, long: latLong.lng})
    }
  }

  ngAfterContentChecked(): void {
        setTimeout(() => {
          this.showQuestion = true
        },500)
  }
  ngOnInit(): void {
    this.initMap();
  }
}