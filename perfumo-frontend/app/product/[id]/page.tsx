import {products} from "@/data/products"


type ProductPageProps = {
    params: {
        id: string
    }
}

export default function ProductPage({params}: ProductPageProps){
    const product = products.find(
        (p) => p.id === Number(params.id)
    )

    if(!product){
        return <p>Product Not Found</p>
    }

    return(
        <main className="p-8">
            <h1 className="text-2xl font-bold">{product.name}</h1>
            <p className="mt-2 text-gray-600">₹{product.price}</p>
        </main>
    )
}

