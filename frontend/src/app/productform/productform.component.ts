import { Component, EventEmitter, Output } from '@angular/core';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-productform',
  templateUrl: './productform.component.html',
  styleUrls: ['./productform.component.css']
})
export class ProductformComponent {
  productList: any;
  filteredProductList:any;
  productCode = '';
  productName = '';
  category = '';
  price = 0;
  editProductId='';
  isEdit=true;
  constructor(private ps: ProductService) { }

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.ps.getProduct().subscribe((res) => {
      this.productList=res;
      this.filteredProductList=[...this.productList]
    });
  }


  addProduct() {
    const productData = {
      productCode: this.productCode,
      productName: this.productName,
      category: this.category,
      price: this.price
    }
    this.ps.postProduct(productData).subscribe((res) => {
      console.log('Product Added Successfully', res);
      this.loadProducts();
    })
  }

  updateProduct(){
    const productData = {
      productCode: this.productCode,
      productName: this.productName,
      category: this.category,
      price: this.price
    }
    this.ps.putProduct(this.editProductId,productData).subscribe((res)=>{
      console.log('Product Updated Successfully',res);
      this.loadProducts();
    })
  }

  onEditProduct(product:any){
    this.productCode=product.productCode;
    this.productName=product.productName;
    this.category=product.category;
    this.price=product.price;
    this.editProductId=product._id;
    this.isEdit=false;

  }

  onDelete(){
    this.loadProducts();
  }


}
