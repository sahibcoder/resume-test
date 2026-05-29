import Link from 'next/link'
import Faq from "@/components/FAQ/Faq";


export default function Home() {
  return (
   <>
   
   <div>Home Page</div>
   <Faq />
   <Link href="/login">Login</Link>
   <Link href="/register">Register</Link>
    <Link href="/contact">Contact</Link>
    <Link href="/about">About</Link>
   </>
   
  );
}
