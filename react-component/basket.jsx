import React from "react";

export default function Basket({apples,numbr}) {
    return <section>
        <h1><span>{apples}</span> apples</h1>
        <h2>basket <span>{numbr}</span></h2>
    </section>
}