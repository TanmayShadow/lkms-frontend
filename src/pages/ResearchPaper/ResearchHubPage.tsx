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
  Link
} from '@mui/material';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ScienceRounded, AutoAwesomeRounded } from '@mui/icons-material';
import axios from 'axios';
import url from '@/utils/url.constants.json';
import { useCookies } from 'react-cookie';

interface ApiResponse {
  response: string;
}

interface ResearchSections {
  researchPapers?: string;
  prerequisites?: string;
}

const ResearchHubPage = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sections, setSections] = useState<ResearchSections>({});
  const theme = useTheme();
  const [cookies] = useCookies(['token']);
  

  const parseResponse = (response: string): ResearchSections => {
    const researchHeader = "## Research Papers";
    const prerequisitesHeader = "## Prerequisites";

    return {
      researchPapers: response.includes(researchHeader)
        ? response.slice(
            response.indexOf(researchHeader),
            response.indexOf(prerequisitesHeader)
          ).trim()
        : '',
      prerequisites: response.includes(prerequisitesHeader)
        ? response.slice(response.indexOf(prerequisitesHeader)).trim()
        : ''
    };
  };
  const mockApiCall = async (): Promise<{ response: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
    "response": "             \n                ## Research Papers\n                Here are some recent and relevant research papers and articles related to blood cancer:\n\n1. **Blood Cancer Journal**\n   - A peer-reviewed fully open access journal dedicated to publishing articles related to hematologic malignancies.\n   - [Visit Blood Cancer Journal](https://www.nature.com/bcj/)\n\n2. **Research articles | Blood Cancer Journal**\n   - Latest research articles published in the Blood Cancer Journal covering various topics in hematologic malignancies.\n   - [Explore Research Articles](https://www.nature.com/bcj/research-articles)\n\n3. **Blood Cancer Discovery**\n   - Provides a critical outlet for high-impact research on all disease subtypes of leukemia, lymphoma, and more.\n   - [Read Blood Cancer Discovery](https://aacrjournals.org/bloodcancerdiscov)\n\n4. **Blood | American Society of Hematology**\n   - Offers free articles that provide insights into recent advancements in blood cancer research.\n   - [Access Blood Journal](https://ashpublications.org/blood)\n\n5. **Leukemia Research Articles - National Cancer Institute**\n   - A collection of research articles focusing on leukemia including clinical trials and ongoing studies.\n   - [Find Articles on Leukemia](https://www.cancer.gov/types/leukemia/research/articles)\n\n6. **Blood Cancers and Research Progress - The Leukemia & Lymphoma Society**\n   - Discusses breakthroughs in cancer treatment stemming from leukemia research.\n   - [Learn About Research Progress](https://www.lls.org/blood-cancers-and-research-progress)\n\n7. **Blood Cancer Journal - NCBI**\n   - A catalog of articles published in the Blood Cancer Journal, accessible via the NCBI platform.\n   - [View NCBI Blood Cancer Journal](https://www.ncbi.nlm.nih.gov/pmc/journals/1694/)\n\n8. **Blood Cancer Journal - Research Communities**\n   - A compilation of articles focusing on hematologic malignancies published through Springer Nature.\n   - [Research Communities on Blood Cancer Journal](https://communities.springernature.com/badges/blood-cancer-journal)\n\nThese resources provide extensive insights into ongoing research, breakthroughs, and clinical studies in the field of blood cancer.\n                \n                ## Prerequisites\n                To effectively study blood cancer, it is essential to have a foundational understanding of the following topics:\n\n### 1. Basic Concepts of Cancer\nUnderstanding what cancer is, including its characteristics and how it differs from normal cell growth, is crucial. Key concepts include mutations, tumor formation, and the general biological mechanisms of cancer.\n\n- **Learn More**: \n  - [What Is Cancer? - NCI](https://www.cancer.gov/about-cancer/understanding/what-is-cancer)\n  - [Basic Cancer Biology](https://cupfoundjo.org/what-is-cup/basic-cancer-biology)\n  - [Cell Biology of Cancer](https://training.seer.cancer.gov/disease/cancer/biology/)\n\n### 2. Types of Blood Cancer\nDifferent forms of blood cancer, such as leukemia, lymphoma, and myeloma, have distinct characteristics, symptoms, and treatment approaches. Familiarity with these types is necessary to understand the specific context of blood cancer.\n\n- **Learn More**: \n  - [Blood cancer types explained - Blood Cancer UK](https://bloodcancer.org.uk/understanding-blood-cancer/blood-cancer-types/)\n  - [Types of Blood Cancer - UPMC Hillman Cancer Center](https://hillman.upmc.com/cancer-care/blood/types)\n\n### 3. Blood Cancer Treatment Options\nKnowledge of the various treatment modalities for blood cancer, including chemotherapy, immunotherapy, and stem cell transplants, is essential for understanding how these cancers are managed.\n\n- **Learn More**: \n  - [Blood Cancer Therapy and Treatment - UPMC Hillman Cancer Center](https://hillman.upmc.com/cancer-care/blood/treatment)\n  - [Blood cancer treatment types - Blood Cancer UK](https://bloodcancer.org.uk/understanding-blood-cancer/treatment/treatment-planning-types/blood-cancer-treatment-types/)\n\nBy gaining an understanding of these prerequisite topics, you will be better equipped to dive into research specifically related to blood cancer.\n                "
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
                    `${url.BASE_URL}${url.AI_PATH}/research_material`,
                    requestBody,
                    {
                        headers: { 
                            'Content-Type': 'application/json', 
                            'X-Authorization': cookies.token 
                        }
                    }
                );
    //    const mockResponse = await mockApiCall();
    //   if (!response.ok) throw new Error('Failed to fetch research data');
      
      if (response.status!==200) throw new Error('Failed to fetch learning path');
      
      const data: ApiResponse = await response.data;
      setSections(parseResponse(data.response));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch research information');
    } finally {
      setLoading(false);
    }
  };

  const MarkdownComponents = {
    h2: ({ node, ...props }: any) => (
      <Typography
        variant="h5"
        gutterBottom
        sx={{
          mt: 4,
          mb: 2,
          fontWeight: 600,
          color: theme.palette.primary.main,
          textAlign: 'left'
        }}
      >
        {props.children}
      </Typography>
    ),
    h3: ({ node, ...props }: any) => (
      <Typography
        variant="h6"
        gutterBottom
        sx={{
          mt: 3,
          mb: 2,
          fontWeight: 500,
          color: theme.palette.text.primary,
          textAlign: 'left'
        }}
      >
        {props.children}
      </Typography>
    ),
    ul: ({ node, depth = 0, ...props }: any) => (
      <ul 
        style={{ 
          paddingLeft: '32px',
          margin: '16px 0',
          listStyle: 'disc',
          textAlign: 'left'
        }} 
        {...props}
      />
    ),
    li: ({ node, depth = 0, ...props }: any) => (
      <li style={{ marginBottom: '8px' }}>
        <Typography
          component="div"
          sx={{
            lineHeight: 1.6,
            color: theme.palette.text.primary,
            textAlign: 'left'
          }}
        >
          {props.children}
        </Typography>
      </li>
    ),
    a: ({ node, ...props }: any) => (
      <Link
        target="_blank"
        rel="noopener noreferrer"
        sx={{
          color: theme.palette.secondary.main,
          textDecoration: 'none',
          fontWeight: 500,
          borderBottom: '1px solid',
          borderColor: 'transparent',
          transition: 'all 0.2s ease',
          '&:hover': {
            borderColor: theme.palette.secondary.main
          },
          textAlign: 'left'
        }}
        {...props}
      />
    ),
    p: ({ node, ...props }: any) => (
      <Typography 
        variant="body1" 
        sx={{ 
          mb: 2,
          lineHeight: 1.7,
          color: theme.palette.text.secondary,
          fontSize: '1rem',
          textAlign: 'left'
        }}
        {...props}
      />
    ),
    strong: ({ node, ...props }: any) => (
      <Box component="span" sx={{ 
        fontWeight: 600, 
        color: theme.palette.text.primary,
        display: 'inline'
      }}>
        {props.children}
      </Box>
    )
  };

  const cleanMarkdown = (content?: string) => 
    content?.replace(/\n\s+/g, '\n').replace(/^\s+|\s+$/g, '') || '';

  return (
    <Container maxWidth="lg" sx={{ py: 4, textAlign: 'left' }}>
      <Box sx={{ mb: 4 }}>
        <ScienceRounded sx={{ 
          fontSize: 48, 
          color: theme.palette.primary.main,
          mb: 2 
        }} />
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            fontWeight: 700,
            color: theme.palette.primary.main,
            textAlign: 'left'
          }}
        >
          Research Assistant
        </Typography>
      </Box>

      <Card sx={{ mb: 4, borderRadius: 2 }}>
        <CardContent>
          <TextField
            fullWidth
            multiline
            minRows={3}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter your research topic (e.g., 'Recent advancements in nanotechnology')"
            variant="outlined"
            disabled={loading}
            sx={{
              '& .MuiOutlinedInput-root': {
                fontSize: '1rem',
                alignItems: 'flex-start',
                textAlign: 'left'
              }
            }}
          />
          
          <Box sx={{ display: 'flex', justifyContent: 'flex-start', mt: 2 }}>
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={loading || !query.trim()}
              sx={{
                px: 4,
                py: 1.2,
                borderRadius: 2,
                textTransform: 'none',
                fontSize: '1rem',
                bgcolor: theme.palette.primary.main,
                '&:hover': {
                  bgcolor: theme.palette.primary.dark
                }
              }}
              startIcon={loading ? <CircularProgress size={20} /> : <AutoAwesomeRounded />}
            >
              {loading ? 'Analyzing...' : 'Find Research'}
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Collapse in={!!error}>
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2, textAlign: 'left' }}>
          {error}
        </Alert>
      </Collapse>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          {sections.researchPapers && (
            <Card sx={{ borderRadius: 2 }}>
              <CardContent>
                <ReactMarkdown
                  components={MarkdownComponents}
                  remarkPlugins={[remarkGfm]}
                >
                  {cleanMarkdown(sections.researchPapers)}
                </ReactMarkdown>
              </CardContent>
            </Card>
          )}
        </Grid>

        <Grid item xs={12} lg={4}>
          {sections.prerequisites && (
            <Card sx={{ borderRadius: 2 }}>
              <CardContent>
                <ReactMarkdown
                  components={MarkdownComponents}
                  remarkPlugins={[remarkGfm]}
                >
                  {cleanMarkdown(sections.prerequisites)}
                </ReactMarkdown>
              </CardContent>
            </Card>
          )}
        </Grid>
      </Grid>
    </Container>
  );
};

export default ResearchHubPage;