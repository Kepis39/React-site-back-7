import { Photo } from "../../../Photo.js"
import { useEffect, useState } from 'react'
import classes from "../Page1_sect9/page1_sect9.module.scss"
export default function Page1_sect9() {
  const [recipes, setRecipes] = useState([])

  useEffect(() => {
    fetch('http://localhost:3000/api/recipes')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setRecipes(Array.isArray(data) ? data : []))
      .catch(console.error)
  }, [])
  return (
    <>
      <section className={classes.sect9}>
       <div className={classes.big_container}>
        <div className={classes.verh_container}>
          <img src={Photo.Recipes}  />
          <h2>Tips & Tricks</h2>
        </div>

        <div className={classes.container}>
          {recipes.map((item) => (
            <article key={item.id} className={classes.card}>
              <img src={item.image_url} alt="" />

              <div className={classes.content}>
                <div className={classes.text}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
               </div>
                <div className={classes.authorRow}>
                  <div className={classes.avatar} />
                  <p>{item.author}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      </section>
    </>
)
}