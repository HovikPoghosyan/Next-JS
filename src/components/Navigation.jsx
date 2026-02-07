import Link from "next/link"

function Navigation() {
	return(
		<nav className="navigation">
			<Link className="nav-link" href="/">Home</Link>
			<Link className="nav-link" href="/users">Users</Link>
			<Link className="nav-link" href="/about">About</Link>
			<Link className="nav-link" href="/contacts">Contacts</Link>
			<Link className="nav-link" href="/wrong">Wrong</Link>
			<Link className="nav-link" href="/getExample">GET</Link>
			<Link className="nav-link" href="/postExample">POST</Link>
		</nav>
	)
}

export default Navigation
