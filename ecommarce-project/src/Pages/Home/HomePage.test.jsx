import { it, expect, describe, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import axios from "axios";

vi.mock("axios");

// חייב להיות לפני שמייבאים את HomePage
vi.mock("../Header.jsx", () => ({
    Header: () => <div>Header</div>,
}));

vi.mock("./ProductsGrid.jsx", () => ({
    ProductsGrid: ({ products }) => (
        <div>
            {products.map((p) => (
                <div key={p.id} data-testid="product">
                    {p.name}
                </div>
            ))}
        </div>
    ),
}));

describe("HomePage component", () => {
    let loadCart;
    let HomePage;

    beforeEach(async () => {
        loadCart = vi.fn();

        axios.get.mockResolvedValue({
            data: [
                { id: "1", name: "Black and Gray Athletic Cotton Socks - 6 Pairs" },
                { id: "2", name: "Intermediate Size Basketball" },
            ],
        });

        // import דינמי אחרי שה-mocks כבר קיימים
        ({ HomePage } = await import("./HomePage"));
    });

    it("displays the products correctly", async () => {
        render(
            <MemoryRouter initialEntries={["/"]}>
                <HomePage cart={{}} loadCart={loadCart} />
            </MemoryRouter>
        );
        const productContainers = await screen.findAllByTestId("product");
        expect(productContainers).toHaveLength(2);
        expect(within(productContainers[0]).getByText("Black and Gray Athletic Cotton Socks - 6 Pairs")).toBeInTheDocument();
        expect(within(productContainers[1]).getByText("Intermediate Size Basketball")).toBeInTheDocument();

    });
});