import React from "react";

import {render , screen} from "@testing-library/react";
import '@testing-library/jest-dom';
import Hero from "../home/Hero";

describe('Hero Component',()=>{
    test('renders hero image ', () => {
        render(<Hero></Hero>);
        const heroImage = screen.getByAltText("HeroImage");
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute("src", "/Assets/homeHero.png");
    });
    
});