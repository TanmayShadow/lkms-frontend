// src/pages/AboutUsPage.tsx

import React from "react";
import {
  Container,
  Box,
  Typography,
  Grid,
  Paper,
  Avatar,
  Button,
  IconButton,
} from "@mui/material";
import aboutimg5 from '../../../assets/aboutimg5.png';
import aboutimg1 from '../../../assets/aboutimg1.png';
import aboutimg2 from '../../../assets/aboutimg2.png';
import aboutimg3 from '../../../assets/aboutimg3.png';
import aboutimg4 from '../../../assets/aboutimg4.png';
import aboutimg6 from '../../../assets/aboutimg6.png';

// Icons for social media or general elements
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { ArrowForward } from "@mui/icons-material";
import Footer from "./Footer";

// --- Data Arrays ---

const teamMembers = [
  {
    name: "Tanmay Shindkar",
    title: "Founder & CEO",
    avatar: "/assets/images/team/priya-sharma.jpg",
    bio: "Visionary leader transforming education with technology.",
    linkedin: "https://www.linkedin.com/in/tanmay-shindkar/",
    twitter: "",
  },
  {
    name: "Mrudul Ahirrao",
    title: "Chief Technology Officer",
    avatar: "/assets/images/team/rohan-verma.jpg",
    bio: "Architecting scalable AI platforms for learning.",
    linkedin: "https://www.linkedin.com/in/mrudul-ahirrao/",
    twitter: "",
  },
  {
    name: "Omkar Pote",
    title: "Chief Security Officer",
    avatar: "/assets/images/team/anjali-mehta.jpg",
    bio: "Crafting intuitive and impactful user experiences.",
    linkedin:"https://www.linkedin.com/in/omkar-pote-02a10822a/",
    twitter: "",
  },
];

// SUGGESTION: Moved tool data into an array for easier mapping in the new layout
const tools = [
  {
    overline: "CAREER GUIDANCE",
    title: "Career Roadmap Generator",
    description:
      "Guide students to success with personalized, AI-driven career paths. Our generator maps out skill requirements, recommended courses, and industry insights, helping students navigate their future with clarity.",
    image:aboutimg6,
  },
  {
    overline: "AI-POWERED ASSESSMENT",
    title: "MCQ & Interview Generator",
    description:
      "Create custom quizzes and simulated interview questions instantly. Our AI generates diverse question types and scenarios to prepare students thoroughly for assessments and career opportunities.",
    image: aboutimg2,
  },
  {
    overline: "ACADEMIC PRODUCTIVITY",
    title: "Research & Journal Assistant",
    description:
      "Streamline academic research and content creation. Our tool assists with generating research outlines, summarizing papers, and structuring journal entries, boosting academic productivity.",
    image:aboutimg1,
  },
  {
    overline: "INTERACTIVE LEARNING",
    title: "Virtual Classroom",
    description:
      "Foster dynamic learning environments with our feature-rich virtual classroom. Live sessions, collaborative whiteboards, instant polls, and seamless content sharing enhance engagement.",
    image: aboutimg3,
  },
];

// --- Main Page Component ---

const AboutUsPage = () => {
  return (
    <><Box sx={{ backgroundColor: "#ffffff", overflowX: "hidden" }}>
      <Box
        sx={{
          background: "linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%)",
          pt: { xs: 8, md: 10 },
          pb: { xs: 4, md: 6 },
          position: "relative",
          clipPath: "polygon(0 0, 100% 0, 100% 85%, 0% 100%)",
          overflow: "hidden",
        }}
      >
        <Container
          maxWidth="lg"
          sx={{ textAlign: "center", position: "relative", zIndex: 1 }}
        >
          <Typography
            variant="h3"
            component="h1"
            sx={{ fontWeight: 800, color: "#1e293b", mb: 1 }}
          >
            About KshitijEdu
          </Typography>
          <Typography
            variant="h6"
            sx={{ color: "#475569", maxWidth: "750px", mx: "auto" }}
          >
            Innovating to build the most effective online learning tools for a
            brighter future.
          </Typography>
          <Box
            sx={{
              mt: 2,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Typography variant="body2" sx={{ color: "#475569", mr: 1 }}>
              Home -
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontWeight: "bold", color: "#475569" }}
            >
              About
            </Typography>
          </Box>
        </Container>
      </Box>
      {/* 2. About KshitijEdu Section */}
      <Container
        maxWidth="lg"
        sx={{ pt: { xs: 6, md: 10 }, pb: { xs: 6, md: 12 } }}
      >
        <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
          <Grid size={{xs:12,md:6}}>
            <Box
              sx={{
                position: "relative",
                width: "100%",
                borderRadius: "24px",
                overflow: "hidden",
                boxShadow: "0 15px 30px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={aboutimg4}
                alt="The KshitijEdu Team Collaborating"
                style={{ width: "100%", height: "auto", display: "block" }} />
              <Box
                sx={{
                  position: "absolute",
                  bottom: "20px",
                  left: "20px",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <IconButton
                  sx={{
                    backgroundColor: "white",
                    "&:hover": { backgroundColor: "#f0f0f0" },
                  }}
                >
                  <PlayArrowIcon sx={{ color: "#4caf50", fontSize: "3rem" }} />
                </IconButton>
                <Typography
                  sx={{
                    ml: 1,
                    color: "white",
                    fontWeight: "bold",
                    textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
                  }}
                >
                  Watch Our Story
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid size={{xs:12,md:6}}>
            {/* Text content remains the same */}
            <Typography
              variant="overline"
              color="primary"
              sx={{ display: "block", mb: 1, fontWeight: "bold" }}
            >
              ABOUT KSHITIJEDU
            </Typography>
            <Typography
              variant="h3"
              sx={{ fontWeight: 800, color: "#1e293b", mb: 3 }}
            >
              Your Partner in Modern Online Learning.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "#475569", lineHeight: 1.7, mb: 3 }}
            >
              Founded on October 7, 2025, KshitijEdu emerged from a deep
              understanding of the evolving needs in education. We are dedicated
              to building intuitive, powerful, and AI-driven tools that empower
              educators and engage students like never before.
            </Typography>
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                <CheckCircleOutlineIcon sx={{ color: "#4caf50", mr: 1 }} />
                <Typography variant="body1" color="text.secondary">
                  Seamless classroom management for productive interactions.
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                <CheckCircleOutlineIcon sx={{ color: "#4caf50", mr: 1 }} />
                <Typography variant="body1" color="text.secondary">
                  AI-powered tools for personalized learning and assessment.
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <CheckCircleOutlineIcon sx={{ color: "#4caf50", mr: 1 }} />
                <Typography variant="body1" color="text.secondary">
                  Robust analytics to track progress and identify growth areas.
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
      <Box sx={{ backgroundColor: "#f0fdf4", py: { xs: 6, md: 12 } }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: { xs: 6, md: 10 } }}>
            <Typography
              variant="overline"
              color="primary"
              sx={{ display: "block", mb: 1, fontWeight: "bold" }}
            >
              OUR TOOLS
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, color: "#1e293b" }}>
              Empowering Learning Through Innovation
            </Typography>
          </Box>
          {/* Mapping over the tools array to create the zigzag pattern */}
          {tools.map((tool, index) => (
            <Grid
              container
              key={index}
              spacing={{ xs: 4, md: 8 }}
              alignItems="center"
              // The core of the zigzag: reverse row direction for odd items
              direction={index % 2 === 0 ? "row" : "row-reverse"}
              sx={{ py: { xs: 4, md: 6 } }} // Vertical spacing between tools
            >
              {/* Image Column */}
              <Grid size={{xs:12,md:6}}>
                <Box
                  sx={{
                    borderRadius: "24px",
                    overflow: "hidden",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  }}
                >
                  <img
                    src={tool.image}
                    alt={tool.title}
                    style={{ width: "100%", height: "auto", display: "block" }} />
                </Box>
              </Grid>
              {/* Text Content Column */}
              <Grid size={{xs:12,md:6}}>
                <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
                  <Typography
                    variant="overline"
                    color="primary"
                    sx={{ fontWeight: "bold" }}
                  >
                    {tool.overline}
                  </Typography>
                  <Typography
                    variant="h4"
                    sx={{ fontWeight: 700, color: "#1e293b", my: 1.5 }}
                  >
                    {tool.title}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ color: "#475569", lineHeight: 1.7, mb: 3 }}
                  >
                    {tool.description}
                  </Typography>
                  {/* <Button
                    variant="contained"
                    endIcon={<ArrowForward />}
                    size="large"
                    sx={{
                      backgroundColor: "#4caf50",
                      "&:hover": {
                        backgroundColor: "#388e3c",
                        transform: "translateY(-2px)",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                      },
                      transition: "all 0.2s ease-in-out",
                    }}
                  >
                    Learn More
                  </Button> */}
                </Box>
              </Grid>
            </Grid>
          ))}
        </Container>
      </Box>
      <Box sx={{ py: { xs: 6, md: 12 }, backgroundColor: "#f8fafc" }}>
        <Container maxWidth="lg" sx={{ textAlign: "center" }}>
          <Typography
            variant="overline"
            color="primary"
            sx={{ display: "block", mb: 1, fontWeight: "bold" }}
          >
            PROFESSIONAL PEOPLE
          </Typography>
          <Typography
            variant="h3"
            sx={{ fontWeight: 800, color: "#1e293b", mb: 6 }}
          >
            Meet Our Dedicated Team
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            {teamMembers.map((member) => (
              <Grid size={{ xs:12,sm:6, md:4}} key={member.name}>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 3,
                    textAlign: "center",
                    borderRadius: "16px",
                    border: "2px solid #e0e0e0",
                    transition: "box-shadow 0.3s, transform 0.3s, border-color 0.3s",
                    "&:hover": {
                      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                      transform: "translateY(-5px)",
                      borderColor: "#4caf50",
                    },
                  }}
                >
                  <Avatar
                    sx={{
                      width: 140,
                      height: 140,
                      mx: "auto",
                      mt: -8,
                      mb: 2,
                      border: "5px solid white",
                      boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                      backgroundColor: "#b2dfdb",
                    }}
                    src={member.avatar} />
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 600, color: "#1e293b", mb: 0.5 }}
                  >
                    {member.name}
                  </Typography>
                  <Typography variant="body1" sx={{ color: "#4caf50", mb: 1 }}>
                    {member.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "#475569", mb: 2, minHeight: 40 }}
                  >
                    {member.bio}
                  </Typography>
                  <Box>
                    <IconButton
                      sx={{ color: "#1e293b", "&:hover": { color: "#4caf50" } }}
                      onClick={() => {
                        window.open(member.linkedin, "_blank");
                      }}
                    >
                      <LinkedInIcon />
                    </IconButton>
                    <IconButton
                      sx={{ color: "#1e293b", "&:hover": { color: "#4caf50" } }}
                      onClick={() => {
                        window.open(member.twitter, "_blank");
                      }}
                    >
                      <TwitterIcon />
                    </IconButton>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      {/* 5. Call to Action Section */}
      <Box
        sx={{
          background: "linear-gradient(90deg, #b2dfdb 0%, #4caf50 100%)",
          py: { xs: 6, md: 10 },
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="lg" sx={{ textAlign: "left" }}>
          <Grid container alignItems="center" spacing={4}>
            <Grid size={{xs:12,md:8}}>
              <Typography
                variant="overline"
                sx={{
                  color: "white",
                  display: "block",
                  mb: 1,
                  fontWeight: "bold",
                }}
              >
                START YOUR JOURNEY
              </Typography>
              <Typography
                variant="h3"
                sx={{ fontWeight: 800, color: "white", mb: 3 }}
              >
                Ready to Transform Your Learning Experience?
              </Typography>
              <Button
                variant="contained"
                size="large"
                sx={{
                  backgroundColor: "white",
                  color: "#1e293b",
                  fontWeight: "bold",
                  py: 1.5,
                  px: 5,
                  "&:hover": {
                    backgroundColor: "#e0e0e0",
                    transform: "scale(1.05)",
                  },
                  transition: "transform 0.2s",
                }}
              >
                Explore Our Tools
              </Button>
            </Grid>
            <Grid
              size={{
              xs:12,
              md:4}}
              sx={{
                display: "flex",
                justifyContent: { xs: "center", md: "flex-end" },
              }}
            >
              <Box
                component="img"
                src={aboutimg5}
                alt="Brain & Lightbulb"
                sx={{ width: { xs: "150px", md: "250px" }, opacity: 0.8 }} />
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box><Footer /></>
  );
};
export default AboutUsPage;
