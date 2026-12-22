import { getProductById } from "@/lib/products";

export default async function ProductDetail({params}:{params:Promise<{id:string}>}){
    //const {id} = await params;
    //const id = (await params).id
    //const foundProduct = getProductById(id as number)
    return<main>
        {/* <h1>PRODUCT DETAIL {id}</h1> */}
        {/* <h1>Name = {foundProduct?.name}</h1> */}
    </main>
}