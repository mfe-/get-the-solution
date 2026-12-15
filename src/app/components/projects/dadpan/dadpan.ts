import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-dadpan',
    standalone: true,
    templateUrl: './dadpan.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [RouterLink]
})
export class DadPanComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
