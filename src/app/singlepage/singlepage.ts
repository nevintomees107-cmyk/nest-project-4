import { ChangeDetectorRef, Component } from '@angular/core';
import { Api } from '../api';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-singlepage',
  styleUrl: './singlepage.css',
  templateUrl: './singlepage.html',
})
export class Singlepage {
product:any
id:any;
  constructor(private api_service:Api,private cdr:ChangeDetectorRef,private ar:ActivatedRoute){}

  ngOnInit(){
    this.id=this.ar.snapshot.params['id']
this.api_service.getproductbyid(this.id).subscribe((res:any)=>{
  this.product=res
  this.cdr.detectChanges()
})
 }
}



