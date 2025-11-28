import { useEffect, useState } from "react";
import MealItem from "./MealItem";
const Meals = () => {
  const [loadedMeals, setLoadedMeals] = useState([]);
  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const response = await fetch("http://localhost:3000/meals");

        const meals = await response.json();

        setLoadedMeals(meals);
      } catch (error) {
        console.log("Error fetching meals:", error);
      }
    };
    fetchMeals();
  }, []);

  return (
    <ul id="meals">
      {loadedMeals.map((meal) => (
        <MealItem key={meal.id} meal={meal} />
      ))}
    </ul>
  );
};
export default Meals;
