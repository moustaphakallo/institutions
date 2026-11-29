import Link from "next/link";
import { PageShell } from "@/components/site";

export default function Partners(){
 return <PageShell><section className="hero compact" style={{backgroundImage:"url('https://images.unsplash.com/photo-1521790797524-b2497295b8a0?auto=format&fit=crop&w=1800&q=85')"}}>
    <div className="container">
        <div className="hero-content">
            <div className="eyebrow">Confiance</div>
            <h1>Nos partenaires</h1>
            <p>Institutions, organisations et entreprises qui nous accompagnent.</p></div></div></section>
            <section className="section"><div className="container">
                <div className="stats" style={{marginBottom:40}}>
                    <div className="stat"><strong>6</strong>
                    <span>Partenaires actifs</span>
                    </div><div className="stat"><strong>6</strong>
                    <span>Domaines d'expertise</span></div>
                    <div className="stat"><strong>4</strong>
                    
                    <span>Villes d'intervention</span></div></div>
                    <div className="section-heading">
                        <div className="eyebrow">Confiance</div>
                        <h2>Ils nous font confiance</h2></div>
                        <div className="grid-3">{["Ministère de l'Agriculture","Chambre de Commerce de Conakry",
                        "Agence de Promotion du Riz Guinéen",
                        "Fédération des Producteurs de Haute-Guinée",
                        "École Nationale des Travaux Publics",
                        "ONG Guinée 44"].map((name,i)=><div className="card card-body" style={{textAlign:"center"}} key={name}>
                            <div style={{width:68,height:68,borderRadius:"50%",background:"#edf4ff",display:"grid",placeItems:"center",
                            margin:"0 auto 14px",fontSize:22,color:"#176bd7",fontWeight:"900"}}>{name.charAt(0)}</div><h3 style={{fontSize:16}}>{name}</h3><a className="card-link" href="#">↗ Visiter le site</a></div>)}
                            </div>
                            </div></section><section className="cta"><h2>Devenir partenaire</h2><p>Vous êtes une institution ou une entreprise : rejoignez notre réseau.</p>
                            <Link className="button button-light" href="/contact">Nous contacter</Link>
                            </section></PageShell>
}
