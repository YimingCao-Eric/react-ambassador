import React, {useEffect, useState} from 'react';
import Layout from "../components/Layout";
import Products from "./Products";
import axios from "axios";
import {Product} from "../models/product";
import {Filters} from "../models/filters";

const ProductBackend = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [filters, setFilters] = useState<Filters>({
        s: '',
        sort: '',
        page: 1,
    });
    const [lastPage, setLastPage] = useState(0);

    useEffect(() => {
        (
            async ()=>{
                try {
                    const arr =[];
                    if (filters.s) {
                        arr.push(`s=${filters.s}`);
                    }
                    if (filters.sort) {
                        arr.push(`sort=${filters.sort}`);
                    }
                    if (filters.page) {
                        arr.push(`page=${filters.page}`);
                    }
                    const {data} = await axios.get(`products/backend?${arr.join('&')}`);
                    setProducts(filters.page === 1 ? (data as any).data : [...products, ...(data as any).data]);
                    setLastPage((data as any).last_page);
                } catch (e) {
                    console.error(e);
                }
            }
        )()
    }, [filters]);
    return (
        <Layout>
            <Products products={products} filters={filters} setFilters={setFilters} lastPage={lastPage} />
        </Layout>
    )
}

export default ProductBackend;