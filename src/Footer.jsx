function Footer() {
    return (
        <footer className="fixed bottom-0 left-0 w-full bg-green-600 text-center py-2 text-white font-medium">
            © {new Date().getFullYear()} MSI All rights reserved
        </footer>
    )
}

export default Footer