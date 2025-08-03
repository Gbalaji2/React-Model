function Navbar({cartCount, onCartClick}){
    return(
        <nav className="navbar">
            <h2>🛍️ Shopping Cart</h2>
            <button onClick={onCartClick}>
                🛒My Cart ({cartCount})
            </button>
        </nav>
    );
}

export default Navbar;