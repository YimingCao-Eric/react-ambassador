import React, {useEffect, useState} from 'react';
import axios from "axios";
import Layout from "../components/Layout";

const Rankings = () => {
    const [rankings, setRankings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (
            async () => {
                try {
                    const {data} = await axios.get("rankings");
                    setRankings(data);
                } catch (error) {
                    console.error('Error fetching rankings:', error);
                    setRankings([]); // Set empty array on error
                } finally {
                    setLoading(false);
                }
            }
        )()
    }, []);

    if (loading) {
        return (
            <Layout>
                <div className="d-flex justify-content-center">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="table-responsive">
                <table className="table table-striped table-sm">
                    <thead>
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Revenue</th>
                    </tr>
                    </thead>
                    <tbody>
                    {Object.keys(rankings) && Object.keys(rankings).map((key: any, index) => {
                        return (
                            <tr key={key}>
                                <td>{index+1}</td>
                                <td>{key}</td>
                                <td>${rankings[key]}</td>
                            </tr>
                        )
                    })}
                    </tbody>
                </table>
            </div>
        </Layout>
    )
}

export default Rankings;