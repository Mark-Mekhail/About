import React from "react";
import { render, screen, within } from "@testing-library/react";
import App from "../../App";

test("introduces Mark and leads with his Databricks role", () => {
  render(<App />);

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Mark Mekhail"
  );
  const experience = screen.getByRole("region", { name: "Experience" });
  expect(
    within(experience)
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent)
  ).toEqual(["Professional", "Internships"]);
  expect(
    within(experience).getAllByRole("heading", { level: 4 })[0]
  ).toHaveTextContent("Databricks");
  expect(
    within(experience).getByText(/cloud compute infrastructure/)
  ).toBeInTheDocument();
  const internshipList = within(experience).getByRole("list", {
    name: "Internships",
  });
  for (const card of within(internshipList).getAllByRole("listitem")) {
    expect(within(card).getByText(/ Intern$/)).toBeInTheDocument();
  }
});

test("links to selected projects and shows the graduation award", () => {
  render(<App />);

  expect(
    screen.getByRole("link", { name: "GitHub for AI Chatbot" })
  ).toHaveAttribute("href", "https://github.com/Mark-Mekhail/AI-Chatbot");
  const education = screen.getByRole("region", { name: "Education" });
  expect(
    within(education).getByRole("heading", {
      name: /Bachelor of Applied Science/,
    })
  ).toBeInTheDocument();
  expect(
    within(education).getByText(/Graduated first.*Achievement Award/)
  ).toBeInTheDocument();
  expect(
    within(education).getByText(
      "Teaching Assistant for Computing Systems I (CPEN 211)"
    )
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: "GitHub for Battleship" })
  ).toHaveAttribute("href", "https://github.com/Mark-Mekhail/Battleship");
});
