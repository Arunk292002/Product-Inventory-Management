import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-productlist',
  templateUrl: './productlist.component.html',
  styleUrls: ['./productlist.component.css']
})
export class ProductlistComponent {
  @Input() products:any[]=[];
  @Output() onProductDeleted = new EventEmitter();
  @Output() onProductEdited = new EventEmitter();

  @Input() filteredProducts:any[]=[];
  selectedCategory='All';

  getCategories(){
    return [...new Set(this.products.map((prod)=>prod.category))];
  }

  filterByCategory(){
    if(this.selectedCategory==='All'){
      this.filteredProducts=[...this.products]
    }
    else{
      this.filteredProducts=this.products.filter((p)=>this.selectedCategory===p.category);
    }
  }

  constructor(private ps:ProductService){
  }
  removeProduct(id:string){
    let decision = confirm("Are You Sure You Want to Delete the Product?");
    if(decision){
    this.ps.deleteProduct(id).subscribe((res)=>{console.log("Product Deleted",res);
      this.onProductDeleted.emit();
    });
    alert("Product Deleted Successfully");
  }
  else{
    alert("Product Not Deleted");
  }
  }

  onEdit(product:any){
    this.onProductEdited.emit(product);
  }

}
