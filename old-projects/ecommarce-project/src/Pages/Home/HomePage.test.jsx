// import { describe, it, expect, vi, beforeEach } from "vitest";
// import { render, screen } from "@testing-library/react";
// import { MemoryRouter } from "react-router-dom";
// import userEvent from "@testing-library/user-event";
// import axios from "axios";

// vi.mock("axios");

// // חשוב: mocks לפני import של HomePage
// vi.mock("../Header.jsx", () => ({
//     Header: () => <div data-testid="header">Header</div>,
// }));

// vi.mock("./ProductsGrid.jsx", () => ({
//     ProductsGrid: ({ products, loadCart }) => (
//         <div>
//             {products.map((p) => (
//                 <div key={p.id} data-testid="product-container">
//                     <div>{p.name}</div>
//                     <button
//                         data-testid={`add-to-cart-button-${p.id}`}
//                         onClick={async () => {
//                             await axios.post("/api/cart-items", { productId: p.id, quantity: 1 });
//                             loadCart();
//                         }}
//                     >
//                         Add
//                     </button>
//                 </div>
//             ))}
//         </div>
//     ),
// }));

// describe("HomePage component", () => {
//     let loadCart;
//     let user;
//     let HomePage;

//     beforeEach(async () => {
//         loadCart = vi.fn();
//         user = userEvent.setup();

//         axios.get.mockResolvedValue({
//             data: [
//                 {
//                     id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
//                     name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
//                 },
//                 {
//                     id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
//                     name: "Intermediate Size Basketball",
//                 },
//             ],
//         });

//         axios.post = vi.fn().mockResolvedValue({ data: {} });

//         // import דינמי אחרי mocks
//         ({ HomePage } = await import("./HomePage"));
//     });

//     it("displays the products correctly", async () => {
//         render(
//             <MemoryRouter initialEntries={["/"]}>
//                 <HomePage cart={{}} loadCart={loadCart} />
//             </MemoryRouter>
//         );

//         expect(
//             await screen.findByText("Black and Gray Athletic Cotton Socks - 6 Pairs")
//         ).toBeInTheDocument();

//         expect(
//             await screen.findByText("Intermediate Size Basketball")
//         ).toBeInTheDocument();
//     });

//     it("adds products to the cart", async () => {
//         render(
//             <MemoryRouter initialEntries={["/"]}>
//                 <HomePage cart={{}} loadCart={loadCart} />
//             </MemoryRouter>
//         );

//         // לחכות שהכפתורים יופיעו (אחרי axios.get)
//         const btn1 = await screen.findByTestId(
//             "add-to-cart-button-e43638ce-6aa0-4b85-b27f-e1d07eb678c6"
//         );
//         const btn2 = await screen.findByTestId(
//             "add-to-cart-button-15b6fc6f-327a-4ec4-896f-486349e85a3d"
//         );

//         await user.click(btn1);
//         await user.click(btn2);

//         expect(axios.post).toHaveBeenNthCalledWith(1, "/api/cart-items", {
//             productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
//             quantity: 1,
//         });

//         expect(axios.post).toHaveBeenNthCalledWith(2, "/api/cart-items", {
//             productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
//             quantity: 1,
//         });

//         expect(loadCart).toHaveBeenCalledTimes(2);
//     });
// });

import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import axios from "axios";

vi.mock("axios");

// mocks לפני import של HomePage
vi.mock("../Header.jsx", () => ({
    Header: () => <div data-testid="header">Header</div>,
}));

vi.mock("./ProductsGrid.jsx", async () => {
    const React = await import("react");

    return {
        ProductsGrid: ({ products, loadCart }) => {
            const [qtyById, setQtyById] = React.useState(() =>
                Object.fromEntries(products.map((p) => [p.id, "1"]))
            );

            // אם מוצרים נטענים אחרי רנדר ראשון
            React.useEffect(() => {
                setQtyById((prev) => {
                    const next = { ...prev };
                    for (const p of products) if (!next[p.id]) next[p.id] = "1";
                    return next;
                });
            }, [products]);

            return (
                <div>
                    {products.map((p) => (
                        <div key={p.id} data-testid="product-container">
                            <div>{p.name}</div>

                            <select
                                data-testid={`quantity-selector-${p.id}`}
                                value={qtyById[p.id] ?? "1"}
                                onChange={(e) =>
                                    setQtyById((prev) => ({ ...prev, [p.id]: e.target.value }))
                                }
                            >
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                            </select>

                            <button
                                data-testid={`add-to-cart-button-${p.id}`}
                                onClick={async () => {
                                    await axios.post("/api/cart-items", {
                                        productId: p.id,
                                        quantity: Number(qtyById[p.id] ?? "1"),
                                    });
                                    loadCart();
                                }}
                            >
                                Add
                            </button>
                        </div>
                    ))}
                </div>
            );
        },
    };
});

describe("HomePage component", () => {
    let loadCart;
    let user;
    let HomePage;

    const prod1 = {
        id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
    };

    const prod2 = {
        id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        name: "Intermediate Size Basketball",
    };

    beforeEach(async () => {
        loadCart = vi.fn();
        user = userEvent.setup();

        axios.get.mockResolvedValue({ data: [prod1, prod2] });
        axios.post = vi.fn().mockResolvedValue({ data: {} });

        ({ HomePage } = await import("./HomePage"));
    });

    it("updates quantities then adds to cart with correct quantities", async () => {
        render(
            <MemoryRouter initialEntries={["/"]}>
                <HomePage cart={{}} loadCart={loadCart} />
            </MemoryRouter>
        );

        // מחכים שהמוצרים יופיעו (אחרי axios.get)
        await screen.findByText(prod1.name);
        await screen.findByText(prod2.name);

        const qty1 = screen.getByTestId(`quantity-selector-${prod1.id}`);
        const qty2 = screen.getByTestId(`quantity-selector-${prod2.id}`);

        await user.selectOptions(qty1, "2");
        await user.selectOptions(qty2, "3");

        const btn1 = screen.getByTestId(`add-to-cart-button-${prod1.id}`);
        const btn2 = screen.getByTestId(`add-to-cart-button-${prod2.id}`);

        await user.click(btn1);
        await user.click(btn2);

        expect(axios.post).toHaveBeenNthCalledWith(1, "/api/cart-items", {
            productId: prod1.id,
            quantity: 2,
        });

        expect(axios.post).toHaveBeenNthCalledWith(2, "/api/cart-items", {
            productId: prod2.id,
            quantity: 3,
        });

        expect(loadCart).toHaveBeenCalledTimes(2);
    });
});