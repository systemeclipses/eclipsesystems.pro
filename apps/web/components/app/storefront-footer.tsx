import Link from "next/link";
import styles from "./storefront-footer.module.css";

const groups=[
  {title:'Shop',links:[['New arrivals','/shop/new-arrivals'],['Women','/shop/womens'],['Men','/shop/mens'],['Kids','/shop/youth'],['Sale','/shop/sale']]},
  {title:'Account',links:[['Your account','/shop/account'],['Saved items','/shop/saved'],['Your bag','/shop/cart']]},
  {title:'Customer care',links:[['Shipping','/shop/help#shipping'],['Returns','/shop/help#returns'],['Help center','/shop/help']]}
];
export function StorefrontFooter(){
  return <footer className={styles.footer} data-storefront-footer><div className={styles.grid}>
    <div className={styles.identity}><Link href="/shop" aria-label="Eclipse shop home"><img src="/brand/wordmark-white.png" alt="Eclipse" width={150} height={63}/></Link><p>© 2026 Eclipse Systems</p></div>
    {groups.map(group=><nav key={group.title} aria-label={`Footer ${group.title}`} className={styles.group}><h2>{group.title}</h2><div>{group.links.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</div></nav>)}
  </div></footer>;
}
