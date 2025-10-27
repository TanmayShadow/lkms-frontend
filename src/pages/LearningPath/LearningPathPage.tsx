import { useState } from 'react';
import {
  Container,
  TextField,
  Button,
  CircularProgress,
  Typography,
  Alert,
  Collapse,
  Box,
  useTheme,
  Card,
  CardContent,
  Grid,
  Fade,
  Grow,
  Zoom,
  Avatar
} from '@mui/material';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { materialOceanic } from 'react-syntax-highlighter/dist/esm/styles/prism';
import {
  AutoAwesomeRounded,
  SchoolRounded,
  ArticleRounded,
  CodeRounded,
  TerminalRounded,
  HourglassTopRounded,
  WorkspacePremiumRounded
} from '@mui/icons-material';
import { ApiRequestConfig } from '@/types/api.types';
import axios from 'axios';
import url from '@/utils/url.constants.json';
import { useCookies } from 'react-cookie';

interface ApiResponse {
  response: string;
}

interface LearningSections {
  learningPath?: string;
  resources?: string;
  certifications?: string;
}

const LearningPathPage = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sections, setSections] = useState<LearningSections>({});
  const theme = useTheme();
  const [cookies] = useCookies(['token']);

  const parseResponse = (response: string): LearningSections => {
    const learningPathHeader = "## Learning Path";
    const resourcesHeader = "## Learning Resources";
    const certificationsHeader = "## Certification Courses";

    const learningPathStart = response.indexOf(learningPathHeader);
    const resourcesStart = response.indexOf(resourcesHeader);
    const certificationsStart = response.indexOf(certificationsHeader);

    return {
      learningPath: response.slice(learningPathStart, resourcesStart).trim(),
      resources: response.slice(resourcesStart, certificationsStart).trim(),
      certifications: response.slice(certificationsStart).trim()
    };
  };

   const mockApiCall = async (): Promise<{ response: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        {
    "response": "\n                ## Learning Path\n                # Learning Path: Understanding Inheritance in Java\n\n## Overview\nInheritance is a core concept in Java and object-oriented programming that allows a new class to inherit fields and methods from an existing class. This learning path is designed for beginners, starting from the basics and gradually moving towards advanced concepts in inheritance.\n\n---\n\n## Learning Map\n\n### 1. Introduction to Object-Oriented Programming (OOP) [Time: 2 hours]\n   - **1.1 What is OOP?**\n     - Basics of OOP, key concepts: Classes, Objects, Methods\n     - Homework: Create simple classes and objects\n   - **1.2 Key Principles of OOP**\n     - Encapsulation\n     - Abstraction\n     - Polymorphism\n     - Inheritance\n\n### 2. Understanding Classes and Objects in Java [Time: 3 hours]\n   - **2.1 Java Classes and Objects**\n     - How to define a class and create objects\n   - **2.2 Constructors and Methods**\n     - Understanding constructors, method overloading\n     - Homework: Build a simple Java application with classes\n\n### 3. Introduction to Inheritance [Time: 3 hours]\n   - **3.1 What is Inheritance?**\n     - Definition and benefits of inheritance\n   - **3.2 Superclass and Subclass**\n     - Understanding parent and child classes\n   - **3.3 The 'extends' keyword**\n     - How to use 'extends' in Java\n\n### 4. Types of Inheritance in Java [Time: 4 hours]\n   - **4.1 Single Inheritance**\n     - Explanation with examples\n     - Homework: Create a simple inheritance hierarchy\n   - **4.2 Multi-level Inheritance**\n     - Explanation with examples\n   - **4.3 Hierarchical Inheritance**\n     - Explanation with examples\n   - **4.4 Multiple Inheritance (Using Interfaces)**\n     - Explanation of how to achieve multiple inheritance through interfaces\n\n### 5. Method Overriding and Keyword 'super' [Time: 2 hours]\n   - **5.1 What is Method Overriding?**\n     - How and why to override methods\n   - **5.2 Use of the 'super' keyword**\n     - How to access superclass methods and fields\n\n### 6. Abstract Classes and Interfaces [Time: 4 hours]\n   - **6.1 Abstract Classes**\n     - Understanding abstract class, methods\n     - Use cases and examples\n   - **6.2 Interfaces**\n     - Understanding interfaces, implementing interfaces in Java\n     - Differences between interfaces and abstract classes\n\n### 7. Polymorphism in Inheritance [Time: 3 hours]\n   - **7.1 What is Polymorphism?**\n     - Compile-time vs. Runtime polymorphism\n   - **7.2 Method Overloading vs. Overriding**\n   - **7.3 Dynamic Method Dispatch**\n     - Understanding how Java resolves method calls\n\n### 8. Practical Applications and Projects [Time: 5 hours]\n   - **8.1 Building a Small Project**\n     - Design a simple library management system using inheritance\n     - Involve multiple classes with hierarchical relationships\n   - **8.2 Code Review and Best Practices**\n     - Reviewing inheritance structures, discussing code organization\n\n### 9. Advanced Inheritance Concepts [Time: 2 hours]\n   - **9.1 The 'final' keyword**\n     - Understanding how 'final' impacts inheritance\n   - **9.2 Understanding Java's Class Hierarchy**\n     - Exploration of the Object class and how all classes inherit from it\n\n---\n\n## Total Estimated Time: 28 Hours\n\n### Additional Resources:\n- **Books:**\n  - \"Effective Java\" by Joshua Bloch\n  - \"Java: A Beginner's Guide\" by Herbert Schildt\n  \n- **Online Courses:**\n  - Udemy: Java Programming Masterclass\n  - Coursera: Java Programming and Software Engineering Fundamentals\n\n### Tips:\n- Practice coding regularly.\n- Engage in online forums and discussions to strengthen understanding.\n- Work on practical projects to consolidate your knowledge.\n\nBy following this learning path, you will develop a solid understanding of inheritance in Java and how it fits within the broader context of object-oriented programming. Good luck!\n                \n                ## Learning Resources\n                Here are some high-quality resources to help you learn about inheritance in Java:\n\n### Medium Articles\n1. **[Beginner's Guide to Java Inheritance](https://medium.com/@AlexanderObregon/beginners-guide-to-java-inheritance-55d22bc18e55)**\n   - An introductory guide to Java inheritance focusing on code reusability and structure.\n\n2. **[Java Inheritance - Step-by-Step Guide to Constructors](https://medium.com/@rahul.tpointtech12/step-by-step-guide-to-java-inheritance-constructors-15c366393381)**\n   - Explains how constructors function within the inheritance hierarchy in Java.\n\n3. **[Master Inheritance In Java With Examples](https://medium.com/edureka/inheritance-in-java-f638d3ed559e)**\n   - Detailed examples on how inheritance works in Java with practical illustrations.\n\n4. **[Inheritance in Java](https://medium.com/@gouravkumar.rao42/inheritance-in-java-ed6af916f5b2)**\n   - A comprehensive tutorial explaining the types and examples of inheritance in Java.\n\n5. **[Java Inheritance](https://medium.com/@kamran.babayevv/java-inheritance-9af0658d4ec9)**\n   - Discusses types of inheritance in Java along with practical examples.\n\n### GitHub Repositories\n1. **[Java Inheritance - cs1302 Tutorials](https://github.com/cs1302uga/cs1302-tutorials/blob/master/inheritance/inheritance.md)**\n   - An official tutorial on Java inheritance and polymorphism.\n\n2. **[Inheritance.md - Interactive Tutorials](https://github.com/ronreiter/interactive-tutorials/blob/master/tutorials/learnjavaonline.org/en/Inheritance.md)**\n   - Covers inheritance basics with clear definitions and examples.\n\n3. **[Java Inheritance Tutorial](https://github.com/carlson-technologies/coffeeclass.io/blob/live/content/articles/java-inheritance-tutorial.mdx)**\n   - Quickstart guide with definitions and code snippets for understanding inheritance in Java.\n\n### YouTube Videos\n1. **[Java Inheritance Tutorial by Bro Code](https://www.youtube.com/watch?v=Zs342ePFvRI)**\n   - Explains the concept of inheritance with practical examples and use cases. Duration: 6:11 minutes.\n\n2. **[Inheritance in Java Tutorial #86 by Alex Lee](https://www.youtube.com/watch?v=zbVAU7lK25Q)**\n   - A detailed tutorial covering various aspects of inheritance in Java. Duration: 10:34 minutes.\n\n3. **[Inheritance in Java Explained by edureka!](https://www.youtube.com/watch?v=nixQyPIAnOQ)**\n   - Comprehensive video explaining inheritance and its types in detail. Duration: 20:34 minutes.\n\n4. **[#48 What is Inheritance in Java by Telusko](https://www.youtube.com/watch?v=dFuVh_Bzy9c)**\n   - A practical introduction to inheritance in Java. Duration: 8:47 minutes.\n\n5. **[Java Inheritance - Subclass and Superclass Program #88 by Alex Lee](https://www.youtube.com/watch?v=iV-rrFETXjY)**\n   - Discusses the creation of subclasses and superclasses in Java with a focus on practical coding examples. Duration: 14:02 minutes.\n\nThese resources should provide you with a solid foundation in understanding inheritance in Java. Happy learning!\n                \n                ## Certification Courses\n                Here are some highly-rated certification courses on Java inheritance that you can explore, categorized into free and paid options:\n\n### Paid Courses\n\n1. **[Inheritance and Data Structures in Java](https://www.coursera.org/learn/java-inheritance-data-structures)**\n   - **Platform:** Coursera\n   - **Duration:** Approximately 16 hours\n   - **Level:** Intermediate\n   - **Description:** This course provides a comprehensive look at Java inheritance, including access modifiers and overriding methods. \n   \n2. **[Object-Oriented Java: Inheritance and Encapsulation](https://www.coursera.org/learn/object-oriented-java-inheritance-and-encapsulation)**\n   - **Platform:** Coursera\n   - **Duration:** Depends on individual pace (approx. 15 hours)\n   - **Level:** Intermediate\n   - **Description:** Covers inheritance, encapsulation, polymorphism, and other object-related topics.\n   \n3. **[Learn Java: Inheritance and Polymorphism](https://www.codecademy.com/learn/learn-java-inheritance-and-polymorphism)**\n   - **Platform:** Codecademy\n   - **Duration:** Depends on individual pace\n   - **Level:** Beginner to Intermediate\n   - **Description:** Focuses on Java classes, methods, inheritance, and polymorphism.\n\n4. **[Oracle's Java Training and Certification](https://education.oracle.com/java/java/pFamily_48)**\n   - **Platform:** Oracle\n   - **Duration:** Varies with program\n   - **Level:** Varies\n   - **Description:** Comprehensive training created by Oracle's Java experts covering various Java topics, including inheritance.\n\n### Free Courses \n\n1. **[Inheritance - Learn Java - Free Interactive Java Tutorial](https://www.learnjavaonline.org/en/Inheritance)**\n   - **Platform:** LearnJavaOnline\n   - **Duration:** Self-paced\n   - **Level:** Beginner\n   - **Description:** An interactive tutorial explaining Java inheritance.\n\n2. **[Java Inheritance (Subclass and Superclass)](https://www.w3schools.com/java/java_inheritance.asp)**\n   - **Platform:** W3Schools\n   - **Duration:** Self-paced\n   - **Level:** Beginner\n   - **Description:** Provides a basic overview of inheritance in Java with examples.\n\nThese courses will help you understand the concepts of inheritance in Java effectively. Choose the one that best fits your learning style and needs!\n                "
});
    }, 10000); // 10 seconds delay
  });
};

  const handleSubmit = async () => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError('');
    const requestBody = {
        "query":query
    };
    try {
        const response = await axios.post(
            `${url.BASE_URL}${url.AI_PATH}/learnpath`,
            requestBody,
            {
                headers: { 
                    'Content-Type': 'application/json', 
                    'X-Authorization': cookies.token 
                }
            }
        );
    //   const response = await mockApiCall();

      if (response.status!==200) throw new Error('Failed to fetch learning path');
      
      const data: ApiResponse = await response.data;
      setSections(parseResponse(data.response));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate learning path');
    } finally {
      setLoading(false);
    }
  };

  const MarkdownComponents = {
    // Keep h1 styling for main title
  h1: ({ node, ...props }: any) => (
    <Typography 
      variant="h4" 
      gutterBottom 
      sx={{ 
        mt: 4, 
        fontWeight: 700, // Bold for main title
        color: theme.palette.primary.main,
        display: 'flex',
        alignItems: 'center',
        gap: 2
      }}
    >
      <AutoAwesomeRounded fontSize="medium" />
      {props.children}
    </Typography>
  ),
    // Update h2 styling for section headers
  h2: ({ node, ...props }: any) => (
    <Typography
      variant="h5"
      gutterBottom
      sx={{
        mt: 4,
        mb: 2,
        fontWeight: 500, // Medium weight for section headers
        color: theme.palette.text.primary,
        borderBottom: `2px solid ${theme.palette.divider}`,
        pb: 1,
        display: 'flex',
        alignItems: 'center',
        gap: 1.5
      }}
    >
      <SchoolRounded fontSize="small" />
      {props.children}
    </Typography>
  ),
    h3: ({ node, ...props }: any) => (
      <Typography
        variant="h6"
        gutterBottom
        sx={{
          mt: 3,
          fontWeight: 500,
          color: theme.palette.text.secondary,
          display: 'flex',
          alignItems: 'center',
          gap: 1
        }}
      >
        <CodeRounded fontSize="small" color="disabled" />
        {props.children}
      </Typography>
    ),
    ul: ({ node, depth = 0, ...props }: any) => (
      <ul 
        style={{ 
          paddingLeft: depth > 0 ? '40px' : '24px',
          listStyleType: 'none',
          margin: '16px 0',
          position: 'relative'
        }} 
        {...props}
      />
    ),
    li: ({ node, ordered, depth = 0, ...props }: any) => (
      <li>
        <Box 
          sx={{ 
            display: 'flex',
            alignItems: 'flex-start',
            mb: 1.5,
            '&:before': {
              content: depth === 0 ? '"•"' : '"◦"',
              color: theme.palette.primary.main,
              mr: 2,
              fontSize: depth === 0 ? '1.2rem' : '1rem',
              position: depth > 0 ? 'absolute' : 'relative',
              left: depth > 0 ? '-20px' : 0
            }
          }}
        >
          {props.children}
        </Box>
      </li>
    ),
    a: ({ node, ...props }: any) => (
      <a
        target="_blank"
        rel="noopener noreferrer"
        style={{
          color: theme.palette.secondary.main,
          textDecoration: 'none',
          fontWeight: 500,
          ':hover': {
            textDecoration: 'underline'
          }
        }}
        {...props}
      />
    ),
    code({ node, inline, className, children, ...props }: any) {
      const match = /language-(\w+)/.exec(className || '');
      return !inline && match ? (
        <SyntaxHighlighter
          style={materialOceanic}
          language={match[1]}
          PreTag="div"
          {...props}
          sx={{ borderRadius: 2, p: 2, my: 2, fontSize: '0.9rem' }}
        >
          {String(children).replace(/\n$/, '')}
        </SyntaxHighlighter>
      ) : (
        <code
          className={className}
          style={{
            backgroundColor: theme.palette.background.default,
            padding: '2px 6px',
            borderRadius: 4,
            fontFamily: 'monospace',
            fontSize: '0.9rem'
          }}
          {...props}
        >
          {children}
        </code>
      );
    },
    p: ({ node, ...props }: any) => (
    <Typography 
      variant="body1" 
      sx={{ 
        mb: 2, 
        lineHeight: 1.6,
        color: theme.palette.text.secondary,
        fontWeight: 400 // Explicit normal weight
      }}
      {...props}
    />
  ),

     

    // Add custom styling for resource items
    ol: ({ node, ...props }: any) => (
      <ol style={{ 
        paddingLeft: '24px', 
        margin: '16px 0',
        listStylePosition: 'outside'
      }} {...props} />
    ),
  };
  

  const cleanMarkdown = (content?: string) => 
    content?.replace(/\n\s+/g, '\n').replace(/^\s+|\s+$/g, '') || '';

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Avatar
          sx={{
            bgcolor: 'primary.main',
            width: 64,
            height: 64,
            mb: 3,
            mx: 'auto',
            boxShadow: 3
          }}
        >
          <TerminalRounded fontSize="large" />
        </Avatar>
        <Typography
          variant="h3"
          gutterBottom
          sx={{
            fontWeight: 800,
            background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          AI Learning Path Generator
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
          Describe your learning goals and get a personalized roadmap with curated resources and certifications
        </Typography>
      </Box>

      <Card sx={{ mb: 4, boxShadow: 3, borderRadius: 4 }}>
        <CardContent>
          <TextField
            fullWidth
            multiline
            minRows={3}
            maxRows={6}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            label="Your Learning Goal"
            placeholder="Example: I want to master Java inheritance and OOP concepts starting from basics"
            variant="outlined"
            disabled={loading}
            InputProps={{
              sx: {
                fontSize: '1.1rem',
                '&:hover fieldset': { borderColor: 'primary.main' }
              }
            }}
          />
          
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
            <Button
              variant="contained"
              size="large"
              onClick={handleSubmit}
              disabled={loading || !query.trim()}
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                fontSize: '1rem',
                background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
                '&:hover': {
                  transform: 'translateY(-1px)',
                  boxShadow: 4
                },
                transition: 'all 0.2s ease'
              }}
              startIcon={loading ? <HourglassTopRounded /> : <AutoAwesomeRounded />}
            >
              {loading ? 'Generating...' : 'Create Learning Path'}
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Collapse in={loading}>
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <Fade in={loading} style={{ transitionDelay: loading ? '300ms' : '0ms' }}>
            <Box sx={{ position: 'relative', display: 'inline-flex' }}>
              <CircularProgress
                size={80}
                thickness={4}
                sx={{ color: theme.palette.primary.light }}
              />
              <Box
                sx={{
                  top: 0,
                  left: 0,
                  bottom: 0,
                  right: 0,
                  position: 'absolute',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <CodeRounded sx={{ fontSize: 40, color: 'primary.main' }} />
              </Box>
            </Box>
          </Fade>
          <Typography variant="body1" sx={{ mt: 3, color: 'text.secondary' }}>
            Analyzing your request...
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
            Our AI is crafting your personalized learning journey
          </Typography>
        </Box>
      </Collapse>

      <Collapse in={!!error}>
        <Alert
          severity="error"
          sx={{
            mb: 4,
            borderRadius: 2,
            boxShadow: 1,
            '& .MuiAlert-icon': { fontSize: 32 }
          }}
        >
          <strong>Oops!</strong> {error}
        </Alert>
      </Collapse>

      <Grid container spacing={4}>
        {/* Learning Path Section */}
      {sections.learningPath && (
        <Zoom in={!!sections.learningPath}>
          <Grid size={{ xs:12}}>
            <Card sx={{ 
              borderRadius: 4, 
              boxShadow: 3, 
              mb: 4,
              textAlign: 'left' // Force left alignment
            }}>
              <CardContent>
                {/* ... [Keep icon and title] */}
                <ReactMarkdown
                  components={MarkdownComponents}
                  remarkPlugins={[remarkGfm]}
                >
                  {cleanMarkdown(sections.learningPath)}
                </ReactMarkdown>
              </CardContent>
            </Card>
          </Grid>
        </Zoom>
      )}

      {/* Learning Resources Section */}
      {sections.resources && (
        <Grow in={!!sections.resources}>
          <Grid size={{xs:12,md:6}}>
            <Card sx={{ 
              borderRadius: 4, 
              boxShadow: 3,
              textAlign: 'left' // Force left alignment
            }}>
              <CardContent>
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  mb: 3,
                  justifyContent: 'flex-start' // Left align header
                }}>
                  <ArticleRounded color="secondary" sx={{ fontSize: 32, mr: 2 }} />
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Learning Resources
                  </Typography>
                </Box>
                <ReactMarkdown
                  components={MarkdownComponents}
                  remarkPlugins={[remarkGfm]}
                >
                  {cleanMarkdown(sections.resources)}
                </ReactMarkdown>
              </CardContent>
            </Card>
          </Grid>
        </Grow>
      )}

      {/* Certification Courses Section */}
      {sections.certifications && (
        <Grow in={!!sections.certifications}>
          <Grid size={{xs:12,md:6}}>
            <Card sx={{ 
              borderRadius: 4, 
              boxShadow: 3,
              textAlign: 'left' // Force left alignment
            }}>
              <CardContent>
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  mb: 3,
                  justifyContent: 'flex-start' // Left align header
                }}>
                  <WorkspacePremiumRounded color="success" sx={{ fontSize: 32, mr: 2 }} />
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Certification Courses
                  </Typography>
                </Box>
                <ReactMarkdown
                  components={MarkdownComponents}
                  remarkPlugins={[remarkGfm]}
                >
                  {cleanMarkdown(sections.certifications)}
                </ReactMarkdown>
              </CardContent>
            </Card>
          </Grid>
        </Grow>
        )}
      </Grid>
    </Container>
      
  );
};

export default LearningPathPage;