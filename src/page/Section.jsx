import React, { useEffect, useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  Chip,
  Card,
  alpha,
  useTheme,
  CircularProgress,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import ScienceIcon from "@mui/icons-material/Science";
import CalculateIcon from "@mui/icons-material/Calculate";
import PhysicsIcon from "@mui/icons-material/Public";
import TopicIcon from "@mui/icons-material/Topic";
import {
  editSections,
  getAllSections,
  getTopicData,
  getTopicDataById,
  postSections,
  postTopicById,
} from "../api/api";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Section() {
  const dispatch = useDispatch();  

  const Loading = useSelector((state) => state?.sectionsdata?.loading);

  const theme = useTheme();
  const sectionsdata = useSelector(
    (state) => state?.sectionsdata?.sectionsData
  );


  const [topicByIdCourseDetails, setTopicByIdCourseDetails] = useState([]);

  const [sectionLoading, setSectionLoading] = useState({}); 
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [dialogType, setDialogType] = useState(null);
  const [currentSection, setCurrentSection] = useState(null);
  const [currentTopic, setCurrentTopic] = useState(null);
  const [newSection, setNewSection] = useState({ name: "", description: "" });
  const [newTopic, setNewTopic] = useState("");
  const [newContent, setNewContent] = useState("");

  useEffect(() => {
    dispatch(getAllSections());
    dispatch(getTopicData());
  }, [dispatch]);

  const handleAddTopic = async ( ) => {
    const response = await dispatch (
    postTopicById ({
      topic : newTopic,
      content : newContent
    }))
    setNewTopic ("")
    setNewContent ("")
    closeDialog();
    return response . data 

  }


  const getSectionIcon = (section) => {
    const iconMap = {
      Biology: ScienceIcon,
      Mathematics: CalculateIcon,
      Physics: PhysicsIcon,
    };
    const IconComponent = iconMap[section.name] || TopicIcon;
    return <IconComponent sx={{ color: "white", fontSize: 28 }} />;
  };

  const getSectionColor = (index) => {
    const colors = [
      "#4CAF50",
      "#2196F3",
      "#9C27B0",
      "#FF9800",
      "#E91E63",
      "#009688",
    ];
    return colors[index % colors.length];
  };

  const getSectionGradient = (color) =>
    `linear-gradient(135deg, ${color} 0%, ${alpha(color, 0.7)} 100%)`;

  const toggleExpand = async (index, id) => {
    // Clear previous topic data when collapsing or switching sections
    if (expandedIndex !== null && expandedIndex !== index) {
      setTopicByIdCourseDetails({});
    }
    
    setExpandedIndex(expandedIndex === index ? null : index);
    
    if (expandedIndex !== index) {
      // Set loading for this specific section
      setSectionLoading(prev => ({ ...prev, [id]: true }));
      await handleGetById(id);
      // Clear loading when done
      setSectionLoading(prev => ({ ...prev, [id]: false }));
    }
  };

  const handleGetById = async (id) => {
    try {
      const res = await dispatch(getTopicDataById(id));
      setTopicByIdCourseDetails(res.payload);
      return res.payload;
    } catch (error) {
      console.error(error);
      setSectionLoading(prev => ({ ...prev, [id]: false }));
    }
  };

  const openDialog = (type, section = null) => {
    setDialogType(type);
    setCurrentSection(section);
    if (type === "editSection" && section )
      setNewSection({
        name: section.name,
        description: section.description || "",
      });
    if ( type === "editTopic" ) setNewTopic ( "" )
    
    if (type === "addTopic") setNewTopic("");
  };

  const closeDialog = () => {
    setDialogType(null);
    setCurrentSection(null);
    setNewSection({ name: "", description: "" });
    setNewTopic("");
  };

  const handleAddSection = async () => {
    if (!newSection.name.trim()) return;
    await dispatch(postSections({ name: newSection.name.trim() }));
    closeDialog();
    dispatch(getAllSections());
  };
 

  const handleEditSection = async () => {
    const edited = {
      ...currentSection,
      ...newSection,
      ...currentTopic
    };
    
    try {
      const res = await dispatch(
        editSections({ id: edited.id, name: edited.name })
      );
      closeDialog();
      dispatch(getAllSections());
    } catch (error) {
      console.error(error);
    }
  };

  const renderHeader = () => (
  <Box
  sx={{
    textAlign: "center",
    mb: 6,
    background: "rgba(255, 255, 255, 0.85)", // soft white with slight transparency
    backdropFilter: "blur(10px)", // iOS-style blur
    p: 4,
    borderRadius: "20px", // more rounded corners
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)", // soft shadow
    position: "relative",
  }}
>
  <Typography
    variant="h3"
    sx={{
      mb: 2,
      fontWeight: 800,
      fontSize: "32px",
      color: "#1C1C1E", // iOS dark text
    }}
  >
    Course Sections
  </Typography>

  <Button
    variant="contained"
    startIcon={<AddIcon />}
    onClick={() => openDialog("addSection")}
    sx={{
      position: "absolute",
      top: 16,
      right: 16,
      textTransform: "none",
      borderRadius: "16px", // smooth rounded
      px: 4,
      py: 1.5,
      fontSize: "16px",
      fontWeight: 600,
      background: "linear-gradient(135deg, #007AFF 0%, #0A84FF 100%)", // Apple blue gradient
      color: "white",
      boxShadow: "0 6px 20px rgba(0,122,255,0.3)", // subtle glow
      "&:hover": {
        background: "linear-gradient(135deg, #0A84FF 0%, #007AFF 100%)",
        transform: "translateY(-2px)",
        boxShadow: "0 8px 25px rgba(0,122,255,0.4)",
      },
    }}
  >
    New Section
  </Button>
</Box>
);

  const renderTopics = (section, sectionColor) => {
    if (!section.topics || section.topics.length === 0)
      return (
        <Typography
          sx={{ mb: 4, color: "text.secondary", fontStyle: "italic" }}
        >
          No topics available for this section.
        </Typography>
      );

    return (
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "repeat(auto-fit, minmax(250px, 1fr))",
          },
          gap: 2,
          mb: 4,
        }}
      >
        {section.topics.map((topic, i) => (
          <Card
            key={i}
            sx={{
              p: 2.5,
              border: `2px solid ${alpha(sectionColor, 0.1)}`,
              background: alpha(sectionColor, 0.03),
              borderRadius: 3,
              transition: "all 0.2s ease",
              "&:hover": {
                borderColor: alpha(sectionColor, 0.3),
                background: alpha(sectionColor, 0.08),
                transform: "translateY(-2px)",
              },
            }}
          >
            <Typography
              sx={{
                fontWeight: 600,
                color: sectionColor,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  background: sectionColor,
                  borderRadius: "50%",
                }}
              />
              {topic}
            </Typography>
          </Card>
        ))}
      </Box>
    );
  };

  const renderActionButtons = (section, sectionColor, sectionGradient) => (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        flexWrap: "wrap",
        pt: 2,
        borderTop: `1px solid ${alpha("#000", 0.1)}`,
      }}
    >
      <Button
        variant="contained"
        startIcon={<AddIcon />}
        sx={{
          textTransform: "none",
          borderRadius: "12px",
          px: 3,
          py: 1,
          background: sectionGradient,
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow: `0 6px 20px ${alpha(sectionColor, 0.4)}`,
          },
        }}
        onClick={() => openDialog("addTopic", section)}
      >
        Add New Topic
      </Button>
      <Button 
        variant="contained"
        startIcon={<EditIcon />}
        sx={{
          textTransform: "none",
          borderRadius: "12px",
          px: 3,
          py: 1,
          borderColor: sectionColor,
          color: sectionColor,
          "&:hover": {
            borderColor: sectionColor,
            background: alpha(sectionColor, 0.04),
            transform: "translateY(-1px)",
          },
        }}
        onClick={() => openDialog("editTopic", section)}
      >
        Edit Topic
      </Button>
      <Button
        variant="outlined"
        startIcon={<EditIcon />}
        sx={{
          textTransform: "none",
          borderRadius: "12px",
          px: 3,
          py: 1,
          borderColor: sectionColor,
          color: sectionColor,
          "&:hover": {
            borderColor: sectionColor,
            background: alpha(sectionColor, 0.04),
            transform: "translateY(-1px)",
          },
        }}
        onClick={() => openDialog("editSection", section)}
      >
        Edit Section
      </Button>
    </Box>
  );

  const renderSectionCard = (section, index) => {
    const sectionColor = getSectionColor(index);
    const sectionGradient = getSectionGradient(sectionColor);
    const isSectionLoading = sectionLoading[section.id];

    return (
      <Accordion
        key={section.id}
        expanded={expandedIndex === index}
        onChange={() => {
          toggleExpand(index, section.id);
        }}
        sx={{
          background: "white",
          border: "none",
          borderRadius: "16px !important",
          mb: 3,
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          overflow: "hidden",
          transition: "all 0.3s ease-in-out",
          "&:hover": {
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            transform: "translateY(-2px)",
          },
          "&::before": { display: "none" },
          "&.Mui-expanded": { margin: "16px 0" },
        }}
      >
        <AccordionSummary
          expandIcon={
            <ExpandMoreIcon
              sx={{
                color: "white",
                background: alpha(sectionColor, 0.8),
                borderRadius: "50%",
                p: 0.5,
              }}
            />
          }
          sx={{
            background: sectionGradient,
            color: "white",
            py: 3,
            px: 4,
            minHeight: "80px",
            "& .MuiAccordionSummary-content": { alignItems: "center", gap: 3 },
          }}
        >
          <Box
            sx={{ display: "flex", alignItems: "center", flexGrow: 1, gap: 3 }}
          >
            <Box
              sx={{
                background: "rgba(255,255,255,0.2)",
                borderRadius: "12px",
                p: 1.5,
                backdropFilter: "blur(10px)",
              }}
            >
              {getSectionIcon(section)}
            </Box>
            <Box>
              <Typography sx={{ fontSize: "22px", fontWeight: 700, mb: 0.5 }}>
                {section.name}
              </Typography>
              {section.description && (
                <Typography
                  sx={{ fontSize: "14px", opacity: 0.9, fontWeight: 400 }}
                >
                  {section.description}
                </Typography>
              )}
            </Box>
          </Box>
          {section.topics && (
            <Chip
              label={`${section.topics.length} topics`}
              sx={{
                background: "rgba(255,255,255,0.2)",
                color: "white",
                fontWeight: 600,
                backdropFilter: "blur(10px)",
              }}
            />
          )}
        </AccordionSummary>

        <AccordionDetails
          sx={{
            background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
            p: 4,
            borderRadius: "0 0 16px 16px",
            minHeight: "400px",
            position: "relative",
          }}
        >
          {isSectionLoading ? (
            // Loading animation overlay
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(255, 255, 255, 0.8)",
                backdropFilter: "blur(4px)",
                zIndex: 10,
                borderRadius: "0 0 16px 16px",
              }}
            >
              <Box sx={{ textAlign: "center" }}>
                <CircularProgress
                  size={60}
                  sx={{
                    color: sectionColor,
                    mb: 2,
                  }}
                />
                <Typography
                  sx={{
                    color: sectionColor,
                    fontWeight: 600,
                    fontSize: "1.1rem",
                  }}
                >
                  Loading topic details...
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: "text.secondary",
                    display: "block",
                    mt: 1,
                  }}
                >
                  Please wait while we fetch the content
                </Typography>
              </Box>
            </Box>
          ) : (
            <>
              <Box sx={{ mb: 4 }}>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 800,
                    color: "text.primary",
                    mb: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 32,
                      background: `linear-gradient(180deg, ${sectionColor}, ${alpha(sectionColor, 0.7)})`,
                      borderRadius: 4,
                    }}
                  />
                  Topic Details
                </Typography>
              </Box>

              <Box
                sx={{
                  background: "white",
                  borderRadius: 3,
                  p: 4,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
                  minHeight: "200px",
                  border: `1px solid ${alpha(sectionColor, 0.1)}`,
                }}
              >
                {topicByIdCourseDetails?.title  ? (
                  <>
                    <Typography
                      variant="h4"
                      sx={{
                        fontWeight: 700,
                        color: "text.primary",
                        mb: 3,
                        pb: 2,
                        borderBottom: `2px solid ${alpha(sectionColor, 0.2)}`,
                      }}
                    >
                      <Link to="">
                      {topicByIdCourseDetails.title}
                      </Link>
                    </Typography>
                    
                    {topicByIdCourseDetails.content && (
                      <Box
                        sx={{
                          color: "text.secondary",
                          lineHeight: 1.8,
                          fontSize: "1.05rem",
                          "& p": { mb: 3 },
                          "& strong": { color: sectionColor },
                        }}
                        dangerouslySetInnerHTML={{ __html: topicByIdCourseDetails.content }}
                      />
                    )}
                  </>
                ) : (
                  <Box
                    sx={{
                      height: "200px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexDirection: "column",
                    }}
                  >
                    <Box
                      sx={{
                        width: 60,
                        height: 60,
                        background: alpha(sectionColor, 0.1),
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 2,
                      }}
                    >
                      <TopicIcon sx={{ fontSize: 30, color: alpha(sectionColor, 0.7) }} />
                    </Box>
                    <Typography sx={{ color: "text.secondary", fontWeight: 500 }}>
                      Your Topic is empty
                    </Typography>
                  </Box>
                )}
              </Box>
              {renderActionButtons(section, sectionColor, sectionGradient)}
            </>
          )}
        </AccordionDetails>
      </Accordion>
    );
  };

  const renderDialog = () => {
    let title = "";
    let content = null;
    let action = null;

    if (dialogType === "addSection") {
      title = "New Section";
      content = (
        <TextField
          sx={{ marginTop: "50px" }}
          label="Section Name"
          fullWidth
          value={newSection.name}
          onChange={(e) =>
            setNewSection({ ...newSection, name: e.target.value })
          }
        />
      );
      action = (
        <Button
          onClick={handleAddSection}
          disabled={!newSection.name.trim()}
          variant="contained"
        >
          Create Section
        </Button>
      );
    } else if (dialogType === "addTopic") {
      title = `Add Topic to ${currentSection?.name}`;
      content = (
        <>
        <TextField
          label="Topic"
          fullWidth
          name="topic"
          sx={{marginTop:"20px"}}
          value={newTopic}
          onChange={(e) => setNewTopic(e.target.value)}
          />
          <TextField
          label="Content"
          fullWidth
          name="content"
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
        />
          </>
      );
      action = (
        <Button
          onClick={handleAddTopic}
          disabled={!newTopic.trim() || !newContent.trim()}
          variant="contained"
        >
          Add Topic
        </Button>
      );
    } else if (dialogType === "editSection") {
      title = `Edit Section ${currentSection?.name}`;
      content = (
        <>
          <TextField
            label="Section Name"
            fullWidth
            value={newSection.name}
            onChange={(e) =>
              setNewSection({ ...newSection, name: e.target.value })
            }
          />
        </>
      );
      action = (
        <Button onClick={handleEditSection} variant="contained">
          Save Changes
        </Button>
      );
    } else if (dialogType === "editTopic") {
      title = `Edit Topic ${currentTopic?.name}`;
      content = (
        <>
          <TextField
            label="Topic Name"
            fullWidth
            value={newTopic.name}
            onChange={(e) =>
              setNewTopic({ ...newTopic, name: e.target.value })
            }
          />
        </>
      );
      action = (
        <Button onClick={handleEditSection} variant="contained">
          Save Changes
        </Button>
      );
    }

    return (
<Dialog
  open={!!dialogType}
  onClose={closeDialog}
  maxWidth="sm"
  fullWidth
  PaperProps={{
    sx: {
      borderRadius: 3, // smoother corners
      background: "#f4f5f7", // modern soft gray
      boxShadow: "0 12px 40px rgba(0,0,0,0.12)", // subtle premium shadow
    },
  }}
>
  <DialogTitle
    sx={{
      background: "#4f46e5", // modern deep blue
      color: "white",
      fontWeight: 600,
      fontSize: "20px",
      textAlign: "center",
      py: 2.5,
      borderRadius: "12px 12px 0 0", // rounded top corners
      letterSpacing: "0.5px",
    }}
  >
    <AddIcon sx={{ mr: 1, verticalAlign: "middle" }} /> {title}
  </DialogTitle>

  <DialogContent sx={{ p: 4 }}>
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {content}
    </Box>
  </DialogContent>

  <DialogActions sx={{ p: 3, gap: 2 }}>
    <Button
      onClick={closeDialog}
      sx={{
        color: "#6b7280", // muted gray
        borderRadius: 2,
        textTransform: "none",
        "&:hover": { backgroundColor: "#e5e7eb" },
      }}
    >
      Cancel
    </Button>
    {action}
  </DialogActions>
</Dialog>

    );
  };

  return (
    <Box
      sx={{
        p: 4,
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        minHeight: "100vh",
      }}
    >
      {Loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-80 z-50">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce"></div>
            <div
              className="w-3 h-3 bg-blue-600 rounded-full animate-bounce"
              style={{ animationDelay: "0.1s" }}
            ></div>
            <div
              className="w-3 h-3 bg-blue-600 rounded-full animate-bounce"
              style={{ animationDelay: "0.2s" }}
            ></div>
          </div>
        </div>
      )}
      {renderHeader()}
      <Box sx={{ maxWidth: "1200px", mx: "auto" }}>
        {sectionsdata?.map((section, index) =>
          renderSectionCard(section, index)
        )}
      </Box>
      {renderDialog()}
    </Box>
  );
}