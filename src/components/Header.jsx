const Header = () => {
    return (
        <header style={{ backgroundColor: "Grey", padding: "10px", display: "flex", alignItems: "center" }}>
            <img 
                src="/vite.svg" 
                alt="Logo" 
                style={{ width: "40px", height: "40px", marginRight: "20px" }}
            />
            <span style={{ marginLeft: "100px" }}>Home</span>
            <span style={{ marginLeft: "100px" }}>Contact</span>
            <span style={{ marginLeft: "100px" }}>About</span>
        </header>
    );
};

export default Header;
