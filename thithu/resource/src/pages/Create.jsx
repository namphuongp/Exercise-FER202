import React, { useState } from "react";
import { Form, Row, Col, Button } from "react-bootstrap";
import axios from "axios";
import { useEffect } from "react";
function Create() {
  const API = "http://localhost:9999/recipes";
  const [recipe, setRecipe] = useState([]);
  const loadRecipe = async () => {
    try {
      const res = await axios.get(API);
      setRecipe(res.data);
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    loadRecipe();
  }, []);
  const [formData, setFormData] = useState({
    name: "",
    ingredients: "",
    instructions: "",
    prepTimeMinutes: "",
    cookTimeMinutes: "",
    difficulty: "",
    cuisine: "",
    tags: "",
    mealType: "",
    image: "thumbnail.png",
  });
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formattedData = {
      ...formData,
      prepTimeMinutes: Number(formData.prepTimeMinutes),
      cookTimeMinutes: Number(formData.cookTimeMinutes),
      tags: formData.tags
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t !== ""),
      mealType: formData.mealType
        .split(",")
        .map((m) => m.trim())
        .filter((m) => m !== ""),

    };

    try {
      const maxId =
        recipe.length > 0
          ? Math.max(...recipe.map((r) => Number(r.id) || 0))
          : 0;
      formattedData.id = (maxId + 1).toString();
      // Gửi request POST để thêm mới
      await axios.post("http://localhost:9999/recipes", formattedData);
      alert("Create new Recipe success!");
    } catch (error) {
      console.error("Lỗi khi lưu dữ liệu:", error);
    }
  };
  return (
    <div className="ms-3" style={{ maxWidth: "500px" }}>
      <h2 className="text-center">Create A New Recipe</h2>
      <Form onSubmit={handleSubmit}>
        <>
          <Row className="mb-3">
            <Form.Group as={Col} controlId="formGridName">
              <Form.Label>Recipe Name: </Form.Label>
              <Form.Control
                required
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g. Classic Margherita Pizza"
              />
            </Form.Group>
          </Row>
          <Row className="mb-3">
            <Form.Group as={Col} controlId="formGridIngredients">
              <Form.Label>Ingredients: </Form.Label>
              <Form.Control
                required
                type="text"
                name="ingredients"
                value={formData.ingredients}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Row>
          <Row className="mb-3">
            <Form.Group as={Col} controlId="formGridInstruction">
              <Form.Label>Instruction: </Form.Label>
              <Form.Control
                required
                type="text"
                name="instructions"
                value={formData.instructions}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Row>
          <Row className="mb-3">
            <Form.Group as={Col} controlId="formGridPrep">
              <Form.Label>Prep Time (Minutes)</Form.Label>
              <Form.Control
                required
                type="number"
                name="prepTimeMinutes"
                value={formData.prepTimeMinutes}
                onChange={handleInputChange}
              />
            </Form.Group>

            <Form.Group as={Col} controlId="formGridCook">
              <Form.Label>Cook Time (Minutes)</Form.Label>
              <Form.Control
                required
                type="number"
                name="cookTimeMinutes"
                value={formData.cookTimeMinutes}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Row>
          <Row className="mb-3">
            <Form.Group as={Col} controlId="formGridCuisine">
              <Form.Label>Cuisine</Form.Label>
              <Form.Control
                required
                type="text"
                name="cuisine"
                value={formData.cuisine}
                onChange={handleInputChange}
                placeholder="e.g. Italian, Asian"
              />
            </Form.Group>
          </Row>
          <Row className="mb-3">
            <Form.Group as={Col} controlId="formGridDifficulty">
              <Form.Label>Difficulty: </Form.Label>
              <Form.Control
                required
                type="text"
                name="difficulty"
                value={formData.difficulty}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Row>

          <Row className="mb-3">
            <Form.Group as={Col} controlId="formGridTags">
              <Form.Label>Tags: </Form.Label>
              <Form.Control
                required
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleInputChange}
                placeholder="Pizza, Italian, Dinner"
              />
            </Form.Group>
          </Row>
          <Row className="mb-3">
            <Form.Group as={Col} controlId="formGridMealType">
              <Form.Label>Meal Type: </Form.Label>
              <Form.Control
                required
                type="text"
                name="mealType"
                value={formData.mealType}
                onChange={handleInputChange}
                placeholder="Dinner, Lunch"
              />
            </Form.Group>
          </Row>
          <Button variant="primary" type="submit">
             Save
          </Button>
        </>
      </Form>
    </div>
  );
}

export default Create;
