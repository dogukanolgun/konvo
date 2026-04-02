"use client";

import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Grid,
  VStack,
  HStack,
  Icon,
  SimpleGrid,
  Link,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import {
  IoCheckmarkCircle,
  IoSparkles,
  IoShieldCheckmark,
  IoPeople,
  IoTrendingUp,
  IoChatbubbles,
  IoMail,
  IoLogoLinkedin,
  IoLogoTwitter,
} from "react-icons/io5";
import {
  BsArrowRight,
  BsGraphUpArrow,
  BsPerson,
  BsBriefcase,
  BsBook,
  BsMegaphone,
  BsCode,
} from "react-icons/bs";
import {
  FiTarget,
  FiRepeat,
  FiUserCheck,
  FiMessageCircle,
} from "react-icons/fi";
import { HiOutlineAcademicCap } from "react-icons/hi";

const MotionBox = motion.create(Box);
const MotionVStack = motion.create(VStack);

// Premium color palette
const colors = {
  navy: "#0A1A2F",
  gold: "#D4AF37",
  white: "#FFFFFF",
  softGray: "#F6F7F9",
  darkGray: "#1a1a2e",
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8 },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
  },
};

export default function LandingPage() {
  return (
    <Box bg={colors.white} overflowX="hidden">
      {/* ═══════════════════════════════════════════════════════════════════
          HERO SECTION — Premium SaaS + Agency Feel (2-Column)
      ═══════════════════════════════════════════════════════════════════ */}
      <Box
        position="relative"
        minH="100vh"
        display="flex"
        alignItems="center"
        pt={{ base: 24, lg: 32 }}
        pb={{ base: 24, lg: 32 }}
        overflow="hidden"
      >
        {/* Subtle gradient background */}
        <Box
          position="absolute"
          inset={0}
          bg={`linear-gradient(135deg, ${colors.softGray} 0%, ${colors.white} 50%, #f0f4ff 100%)`}
          zIndex={0}
        />

        {/* Soft glow effects */}
        <Box
          position="absolute"
          top="-10%"
          right="10%"
          w="600px"
          h="600px"
          bg={`radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 70%)`}
          zIndex={0}
        />
        <Box
          position="absolute"
          bottom="-20%"
          left="-5%"
          w="500px"
          h="500px"
          bg={`radial-gradient(circle, rgba(10, 26, 47, 0.05) 0%, transparent 70%)`}
          zIndex={0}
        />

        <Container
          maxW="1400px"
          px={{ base: 6, md: 12, lg: 16 }}
          position="relative"
          zIndex={1}
        >
          <Grid
            templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
            gap={{ base: 12, lg: 16 }}
            alignItems="center"
          >
            {/* Left Column — Headlines & CTAs */}
            <MotionVStack
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              spacing={8}
              align={{ base: "center", lg: "start" }}
              textAlign={{ base: "center", lg: "left" }}
            >
              {/* Badge */}
              <MotionBox variants={fadeInUp}>
                <HStack
                  spacing={2}
                  bg={colors.navy}
                  color={colors.white}
                  px={5}
                  py={2.5}
                  rounded="full"
                  fontSize="sm"
                  fontWeight="semibold"
                >
                  <Icon as={IoSparkles} color={colors.gold} />
                  <Text>Skool Lead Acquisition Agency</Text>
                </HStack>
              </MotionBox>

              {/* Headline */}
              <MotionBox variants={fadeInUp}>
                <Heading
                  as="h1"
                  fontSize={{ base: "4xl", md: "5xl", lg: "5xl", xl: "6xl" }}
                  fontWeight="800"
                  lineHeight="1.1"
                  letterSpacing="-0.02em"
                  color={colors.navy}
                >
                  Turn Skool Communities Into
                  <br />
                  <Box as="span" color={colors.gold}>
                    Your Best Clients
                  </Box>
                </Heading>
              </MotionBox>

              {/* Subheadline */}
              <MotionBox variants={fadeInUp}>
                <Text
                  fontSize={{ base: "lg", md: "xl" }}
                  color="gray.600"
                  lineHeight="1.8"
                  maxW="540px"
                  opacity={0.85}
                >
                  We find high-intent buyers inside Skool communities, send
                  AI-personalized DMs, and book qualified calls on your calendar
                  — so you can focus on closing.
                </Text>
              </MotionBox>

              {/* CTAs */}
              <MotionBox variants={fadeInUp} pt={4}>
                <VStack spacing={4} align={{ base: "center", lg: "start" }}>
                  <Button
                    size="lg"
                    h={16}
                    px={10}
                    bg={`linear-gradient(135deg, ${colors.navy} 0%, #1e3a5f 100%)`}
                    color={colors.white}
                    fontSize="lg"
                    fontWeight="bold"
                    rounded="full"
                    _hover={{
                      transform: "translateY(-3px)",
                      boxShadow: `0 20px 40px rgba(10, 26, 47, 0.25)`,
                    }}
                    transition="all 0.3s"
                    boxShadow="0 10px 30px rgba(10, 26, 47, 0.15)"
                    rightIcon={<BsArrowRight />}
                  >
                    Book a Strategy Call
                  </Button>
                  <Link
                    fontSize="sm"
                    color="gray.500"
                    fontWeight="medium"
                    _hover={{ color: colors.gold }}
                  >
                    See how it works →
                  </Link>
                </VStack>
              </MotionBox>
            </MotionVStack>

            {/* Right Column — DM Pipeline Visualization */}
            <MotionBox
              initial="hidden"
              animate="visible"
              variants={fadeInRight}
            >
              <Box
                position="relative"
                bg={colors.white}
                rounded="3xl"
                p={8}
                boxShadow="0 40px 80px rgba(10, 26, 47, 0.12)"
                border="1px solid"
                borderColor="gray.100"
              >
                {/* Glow behind */}
                <Box
                  position="absolute"
                  top="-20px"
                  right="-20px"
                  w="200px"
                  h="200px"
                  bg={`radial-gradient(circle, ${colors.gold}20 0%, transparent 70%)`}
                  zIndex={0}
                />

                {/* Header */}
                <HStack mb={6} position="relative" zIndex={1}>
                  <Box w={3} h={3} rounded="full" bg="red.400" />
                  <Box w={3} h={3} rounded="full" bg="yellow.400" />
                  <Box w={3} h={3} rounded="full" bg="green.400" />
                  <Text
                    ml={4}
                    fontSize="sm"
                    fontWeight="medium"
                    color="gray.500"
                  >
                    DM Pipeline Dashboard
                  </Text>
                </HStack>

                {/* Pipeline visualization */}
                <VStack spacing={4} position="relative" zIndex={1}>
                  {[
                    {
                      label: "Prospects Identified",
                      value: "2,847",
                      color: "blue.500",
                      width: "100%",
                    },
                    {
                      label: "DMs Sent",
                      value: "1,423",
                      color: "purple.500",
                      width: "85%",
                    },
                    {
                      label: "Replies Received",
                      value: "312",
                      color: "green.500",
                      width: "60%",
                    },
                    {
                      label: "Calls Booked",
                      value: "47",
                      color: colors.gold,
                      width: "35%",
                    },
                  ].map((item, index) => (
                    <Box key={index} w="full">
                      <HStack justify="space-between" mb={2}>
                        <Text
                          fontSize="sm"
                          fontWeight="medium"
                          color="gray.600"
                        >
                          {item.label}
                        </Text>
                        <Text
                          fontSize="sm"
                          fontWeight="bold"
                          color={colors.navy}
                        >
                          {item.value}
                        </Text>
                      </HStack>
                      <Box
                        w="full"
                        h={3}
                        bg="gray.100"
                        rounded="full"
                        overflow="hidden"
                      >
                        <MotionBox
                          initial={{ width: 0 }}
                          animate={{ width: item.width }}
                          transition={{ duration: 1, delay: 0.5 + index * 0.2 }}
                          h="full"
                          bg={item.color}
                          rounded="full"
                        />
                      </Box>
                    </Box>
                  ))}
                </VStack>

                {/* Bottom stats */}
                <HStack
                  mt={8}
                  pt={6}
                  borderTop="1px solid"
                  borderColor="gray.100"
                  justify="space-between"
                >
                  <VStack spacing={0} align="start">
                    <Text fontSize="2xl" fontWeight="800" color={colors.navy}>
                      32%
                    </Text>
                    <Text fontSize="xs" color="gray.500">
                      Reply Rate
                    </Text>
                  </VStack>
                  <VStack spacing={0} align="center">
                    <Text fontSize="2xl" fontWeight="800" color={colors.gold}>
                      $47K
                    </Text>
                    <Text fontSize="xs" color="gray.500">
                      Pipeline Value
                    </Text>
                  </VStack>
                  <VStack spacing={0} align="end">
                    <Text fontSize="2xl" fontWeight="800" color="green.500">
                      15x
                    </Text>
                    <Text fontSize="xs" color="gray.500">
                      ROI
                    </Text>
                  </VStack>
                </HStack>
              </Box>
            </MotionBox>
          </Grid>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          WHY SKOOL IS UNDERRATED — 3 Horizontal Cards
      ═══════════════════════════════════════════════════════════════════ */}
      <Box py={{ base: 24, lg: 32 }} bg={colors.white}>
        <Container maxW="1200px" px={{ base: 6, md: 12 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={16}
          >
            {/* Section header */}
            <MotionBox
              variants={fadeInUp}
              textAlign="center"
              maxW="3xl"
              mx="auto"
            >
              <Text
                fontSize="sm"
                fontWeight="bold"
                color={colors.gold}
                textTransform="uppercase"
                letterSpacing="widest"
                mb={4}
              >
                The Opportunity
              </Text>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                fontWeight="800"
                color={colors.navy}
                lineHeight="1.2"
              >
                Why Skool Is the Most{" "}
                <Box as="span" color={colors.gold}>
                  Underrated
                </Box>{" "}
                Lead Source
              </Heading>
            </MotionBox>

            {/* 3 Cards */}
            <Grid
              templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }}
              gap={8}
              w="full"
            >
              {[
                {
                  icon: IoPeople,
                  title: "Pre-Qualified Buyers",
                  description:
                    "Skool members pay $29-$299/mo to learn. They're serious, invested, and actively looking for solutions.",
                },
                {
                  icon: IoTrendingUp,
                  title: "Zero Competition",
                  description:
                    "While everyone fights over cold email and LinkedIn, Skool communities remain virtually untapped.",
                },
                {
                  icon: IoChatbubbles,
                  title: "Warm Conversations",
                  description:
                    "DMs inside communities feel natural. No spam filters. No gatekeepers. Just direct access to decision-makers.",
                },
              ].map((item, index) => (
                <MotionBox key={index} variants={fadeInUp}>
                  <Box
                    bg={colors.white}
                    rounded="2xl"
                    p={8}
                    h="full"
                    border="1px solid"
                    borderColor="gray.100"
                    boxShadow="0 4px 20px rgba(0,0,0,0.04)"
                    _hover={{
                      boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                      transform: "translateY(-4px)",
                    }}
                    transition="all 0.3s"
                  >
                    <Box
                      w={16}
                      h={16}
                      rounded="full"
                      bg={`${colors.gold}15`}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      mb={6}
                    >
                      <Icon as={item.icon} boxSize={7} color={colors.gold} />
                    </Box>
                    <Heading
                      as="h3"
                      fontSize="xl"
                      fontWeight="bold"
                      color={colors.navy}
                      mb={3}
                    >
                      {item.title}
                    </Heading>
                    <Text color="gray.600" lineHeight="1.7">
                      {item.description}
                    </Text>
                  </Box>
                </MotionBox>
              ))}
            </Grid>
          </MotionVStack>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          THE OPPORTUNITY — Big Visual Impact
      ═══════════════════════════════════════════════════════════════════ */}
      <Box
        py={{ base: 24, lg: 32 }}
        bg={colors.softGray}
        position="relative"
        overflow="hidden"
      >
        {/* Subtle gradient */}
        <Box
          position="absolute"
          top="50%"
          right="-10%"
          transform="translateY(-50%)"
          w="600px"
          h="600px"
          bg={`radial-gradient(circle, ${colors.gold}10 0%, transparent 60%)`}
        />

        <Container
          maxW="1200px"
          px={{ base: 6, md: 12 }}
          position="relative"
          zIndex={1}
        >
          <Grid
            templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
            gap={{ base: 12, lg: 20 }}
            alignItems="center"
          >
            {/* Left — Text */}
            <MotionVStack
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              spacing={8}
              align="start"
            >
              <MotionBox variants={fadeInUp}>
                <Text
                  fontSize="sm"
                  fontWeight="bold"
                  color={colors.gold}
                  textTransform="uppercase"
                  letterSpacing="widest"
                >
                  Massive Untapped Market
                </Text>
              </MotionBox>

              <MotionBox variants={fadeInUp}>
                <Heading
                  as="h2"
                  fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                  fontWeight="800"
                  color={colors.navy}
                  lineHeight="1.15"
                >
                  10,000+ Skool Communities.
                  <br />
                  <Box as="span" color={colors.gold}>
                    500K+ Active Buyers.
                  </Box>
                </Heading>
              </MotionBox>

              <MotionBox variants={fadeInUp}>
                <Text
                  fontSize="lg"
                  color="gray.600"
                  lineHeight="1.8"
                  maxW="500px"
                >
                  Every day, thousands of coaches, consultants, and course
                  creators pay to be inside Skool communities. They&apos;re
                  looking for solutions, tools, and partners. Most businesses
                  have no idea how to reach them.
                </Text>
              </MotionBox>

              <MotionBox variants={fadeInUp}>
                <Text fontSize="xl" fontWeight="bold" color={colors.navy}>
                  We do.
                </Text>
              </MotionBox>
            </MotionVStack>

            {/* Right — Growth Graph Visualization */}
            <MotionBox
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInRight}
            >
              <Box
                bg={colors.white}
                rounded="3xl"
                p={8}
                boxShadow="0 30px 60px rgba(10, 26, 47, 0.1)"
                border="1px solid"
                borderColor="gray.100"
                position="relative"
                overflow="hidden"
              >
                {/* Graph header */}
                <HStack justify="space-between" mb={8}>
                  <Text fontWeight="bold" color={colors.navy}>
                    Lead Growth
                  </Text>
                  <HStack spacing={4}>
                    <HStack spacing={2}>
                      <Box w={3} h={3} rounded="full" bg="blue.500" />
                      <Text fontSize="xs" color="gray.500">
                        Before
                      </Text>
                    </HStack>
                    <HStack spacing={2}>
                      <Box w={3} h={3} rounded="full" bg={colors.gold} />
                      <Text fontSize="xs" color="gray.500">
                        After
                      </Text>
                    </HStack>
                  </HStack>
                </HStack>

                {/* Bar chart */}
                <HStack spacing={4} align="end" h="200px">
                  {[
                    { before: 20, after: 45 },
                    { before: 25, after: 60 },
                    { before: 18, after: 75 },
                    { before: 30, after: 90 },
                    { before: 22, after: 100 },
                    { before: 28, after: 85 },
                  ].map((item, index) => (
                    <VStack key={index} flex={1} spacing={2} align="center">
                      <HStack spacing={1} align="end" h="180px">
                        <MotionBox
                          initial={{ height: 0 }}
                          whileInView={{ height: `${item.before}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: index * 0.1 }}
                          w={4}
                          bg="blue.200"
                          rounded="t-md"
                        />
                        <MotionBox
                          initial={{ height: 0 }}
                          whileInView={{ height: `${item.after}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.8,
                            delay: 0.3 + index * 0.1,
                          }}
                          w={4}
                          bg={colors.gold}
                          rounded="t-md"
                        />
                      </HStack>
                      <Text fontSize="xs" color="gray.400">
                        M{index + 1}
                      </Text>
                    </VStack>
                  ))}
                </HStack>

                {/* Growth indicator */}
                <HStack
                  mt={6}
                  pt={6}
                  borderTop="1px solid"
                  borderColor="gray.100"
                  justify="center"
                  spacing={3}
                >
                  <Icon as={BsGraphUpArrow} color="green.500" boxSize={5} />
                  <Text fontWeight="bold" color="green.500" fontSize="lg">
                    +340% Lead Growth
                  </Text>
                </HStack>
              </Box>
            </MotionBox>
          </Grid>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          HOW IT WORKS — 4-Step Process
      ═══════════════════════════════════════════════════════════════════ */}
      <Box py={{ base: 24, lg: 32 }} bg={colors.white}>
        <Container maxW="1200px" px={{ base: 6, md: 12 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={16}
          >
            {/* Section header */}
            <MotionBox
              variants={fadeInUp}
              textAlign="center"
              maxW="3xl"
              mx="auto"
            >
              <Text
                fontSize="sm"
                fontWeight="bold"
                color={colors.gold}
                textTransform="uppercase"
                letterSpacing="widest"
                mb={4}
              >
                How It Works
              </Text>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                fontWeight="800"
                color={colors.navy}
                lineHeight="1.2"
              >
                From Zero to Booked Calls in 4 Steps
              </Heading>
            </MotionBox>

            {/* 4 Steps Grid */}
            <Grid
              templateColumns={{
                base: "1fr",
                md: "repeat(2, 1fr)",
                lg: "repeat(4, 1fr)",
              }}
              gap={8}
              w="full"
              position="relative"
            >
              {/* Connector line (desktop only) */}
              <Box
                display={{ base: "none", lg: "block" }}
                position="absolute"
                top="80px"
                left="12%"
                right="12%"
                h="2px"
                bg="gray.100"
                zIndex={0}
              />

              {[
                {
                  step: 1,
                  icon: FiTarget,
                  title: "Community Mapping",
                  description:
                    "We identify Skool communities filled with your ideal buyers.",
                },
                {
                  step: 2,
                  icon: FiMessageCircle,
                  title: "AI Personalization",
                  description:
                    "Each DM references their profile, posts, and interests.",
                },
                {
                  step: 3,
                  icon: FiRepeat,
                  title: "Smart Follow-Ups",
                  description:
                    "Automated sequences ensure no prospect slips away.",
                },
                {
                  step: 4,
                  icon: FiUserCheck,
                  title: "Calls Booked",
                  description:
                    "Qualified leads land directly on your calendar.",
                },
              ].map((item, index) => (
                <MotionBox
                  key={index}
                  variants={fadeInUp}
                  position="relative"
                  zIndex={1}
                >
                  <VStack
                    spacing={6}
                    textAlign="center"
                    bg={colors.white}
                    rounded="2xl"
                    p={8}
                    h="full"
                    border="1px solid"
                    borderColor="gray.100"
                    _hover={{
                      transform: "scale(1.03)",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                    }}
                    transition="all 0.3s"
                  >
                    {/* Step number */}
                    <Box
                      w={16}
                      h={16}
                      rounded="full"
                      bg={colors.navy}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      boxShadow="0 10px 20px rgba(10, 26, 47, 0.2)"
                    >
                      <Text
                        fontSize="2xl"
                        fontWeight="800"
                        color={colors.white}
                      >
                        {item.step}
                      </Text>
                    </Box>

                    {/* Icon */}
                    <Icon as={item.icon} boxSize={8} color={colors.gold} />

                    <Heading
                      as="h3"
                      fontSize="lg"
                      fontWeight="bold"
                      color={colors.navy}
                    >
                      {item.title}
                    </Heading>
                    <Text color="gray.600" fontSize="sm" lineHeight="1.7">
                      {item.description}
                    </Text>
                  </VStack>
                </MotionBox>
              ))}
            </Grid>
          </MotionVStack>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          WHY SKOOL LEADS ARE HIGH QUALITY — Two Column
      ═══════════════════════════════════════════════════════════════════ */}
      <Box py={{ base: 24, lg: 32 }} bg={colors.softGray}>
        <Container maxW="1200px" px={{ base: 6, md: 12 }}>
          <Grid
            templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
            gap={{ base: 12, lg: 16 }}
            alignItems="center"
          >
            {/* Left — Mockup */}
            <MotionBox
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <Box
                bg={colors.white}
                rounded="3xl"
                p={6}
                boxShadow="0 30px 60px rgba(10, 26, 47, 0.1)"
                border="1px solid"
                borderColor="gray.100"
              >
                {/* Community list mockup */}
                <Text fontWeight="bold" color={colors.navy} mb={4}>
                  Target Communities
                </Text>
                <VStack spacing={3}>
                  {[
                    {
                      name: "Coaching Business Mastery",
                      members: "12.4K",
                      growth: "+23%",
                    },
                    {
                      name: "Agency Owners Network",
                      members: "8.7K",
                      growth: "+18%",
                    },
                    {
                      name: "Course Creator Hub",
                      members: "15.2K",
                      growth: "+31%",
                    },
                    {
                      name: "Consulting Pros",
                      members: "6.3K",
                      growth: "+15%",
                    },
                  ].map((community, index) => (
                    <HStack
                      key={index}
                      w="full"
                      p={4}
                      bg={colors.softGray}
                      rounded="xl"
                      justify="space-between"
                    >
                      <HStack spacing={3}>
                        <Box
                          w={10}
                          h={10}
                          rounded="lg"
                          bg={`${colors.gold}20`}
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                        >
                          <Icon as={IoPeople} color={colors.gold} />
                        </Box>
                        <Box>
                          <Text
                            fontWeight="semibold"
                            color={colors.navy}
                            fontSize="sm"
                          >
                            {community.name}
                          </Text>
                          <Text fontSize="xs" color="gray.500">
                            {community.members} members
                          </Text>
                        </Box>
                      </HStack>
                      <Text fontSize="sm" fontWeight="bold" color="green.500">
                        {community.growth}
                      </Text>
                    </HStack>
                  ))}
                </VStack>
              </Box>
            </MotionBox>

            {/* Right — Bullet points */}
            <MotionVStack
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              spacing={8}
              align="start"
            >
              <MotionBox variants={fadeInUp}>
                <Text
                  fontSize="sm"
                  fontWeight="bold"
                  color={colors.gold}
                  textTransform="uppercase"
                  letterSpacing="widest"
                >
                  Quality Over Quantity
                </Text>
              </MotionBox>

              <MotionBox variants={fadeInUp}>
                <Heading
                  as="h2"
                  fontSize={{ base: "2xl", md: "3xl", lg: "4xl" }}
                  fontWeight="800"
                  color={colors.navy}
                  lineHeight="1.2"
                >
                  Why Skool Leads Convert at 3x the Rate
                </Heading>
              </MotionBox>

              <VStack spacing={4} align="start" w="full">
                {[
                  "They already pay monthly to be in communities",
                  "They're actively seeking growth solutions",
                  "They trust recommendations from within the community",
                  "No spam filters or gatekeepers blocking your message",
                  "Higher response rates than cold email or LinkedIn",
                  "Built-in social proof and credibility",
                ].map((item, index) => (
                  <MotionBox key={index} variants={fadeInUp}>
                    <HStack spacing={4}>
                      <Icon
                        as={IoCheckmarkCircle}
                        boxSize={6}
                        color={colors.gold}
                      />
                      <Text fontSize="lg" color="gray.700">
                        {item}
                      </Text>
                    </HStack>
                  </MotionBox>
                ))}
              </VStack>
            </MotionVStack>
          </Grid>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          WHO THIS IS FOR — 6-Item Grid
      ═══════════════════════════════════════════════════════════════════ */}
      <Box py={{ base: 24, lg: 32 }} bg={colors.white}>
        <Container maxW="1200px" px={{ base: 6, md: 12 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={16}
          >
            {/* Section header */}
            <MotionBox
              variants={fadeInUp}
              textAlign="center"
              maxW="3xl"
              mx="auto"
            >
              <Text
                fontSize="sm"
                fontWeight="bold"
                color={colors.gold}
                textTransform="uppercase"
                letterSpacing="widest"
                mb={4}
              >
                Who This Is For
              </Text>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                fontWeight="800"
                color={colors.navy}
                lineHeight="1.2"
              >
                Built for High-Ticket Businesses
              </Heading>
            </MotionBox>

            {/* 6 Items Grid */}
            <SimpleGrid columns={{ base: 2, md: 3 }} spacing={6} w="full">
              {[
                { icon: HiOutlineAcademicCap, title: "Coaches" },
                { icon: BsPerson, title: "Consultants" },
                { icon: BsBriefcase, title: "Agency Owners" },
                { icon: BsBook, title: "Course Creators" },
                { icon: BsMegaphone, title: "Community Builders" },
                { icon: BsCode, title: "SaaS Founders" },
              ].map((item, index) => (
                <MotionBox key={index} variants={scaleIn}>
                  <VStack
                    spacing={4}
                    p={8}
                    bg={colors.softGray}
                    rounded="2xl"
                    _hover={{
                      bg: colors.white,
                      boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                    }}
                    transition="all 0.3s"
                  >
                    <Icon as={item.icon} boxSize={10} color={colors.navy} />
                    <Text fontWeight="bold" color={colors.navy}>
                      {item.title}
                    </Text>
                  </VStack>
                </MotionBox>
              ))}
            </SimpleGrid>
          </MotionVStack>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          PRICING SECTION — Premium Cards
      ═══════════════════════════════════════════════════════════════════ */}
      <Box py={{ base: 24, lg: 32 }} bg={colors.softGray}>
        <Container maxW="1400px" px={{ base: 6, md: 12 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={16}
          >
            {/* Section header */}
            <MotionBox
              variants={fadeInUp}
              textAlign="center"
              maxW="3xl"
              mx="auto"
            >
              <Text
                fontSize="sm"
                fontWeight="bold"
                color={colors.gold}
                textTransform="uppercase"
                letterSpacing="widest"
                mb={4}
              >
                Pricing
              </Text>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                fontWeight="800"
                color={colors.navy}
                lineHeight="1.2"
                mb={4}
              >
                Choose Your Growth Plan — Fill Your Pipeline Faster Than Ever
              </Heading>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color="gray.600"
                lineHeight="1.8"
                maxW="800px"
                mx="auto"
              >
                Whether you&apos;re testing the waters or ready to dominate your
                market, we have a package for every stage of growth. Start
                small, scale fast, and maximize ROI.
              </Text>
            </MotionBox>

            {/* Pricing Cards */}
            <Grid
              templateColumns={{
                base: "1fr",
                md: "repeat(2, 1fr)",
                xl: "repeat(5, 1fr)",
              }}
              gap={{ base: 8, lg: 5 }}
              w="full"
              alignItems="stretch"
            >
              {/* Growth Plan */}
              <MotionBox variants={fadeInUp}>
                <Box
                  bg={colors.white}
                  rounded="3xl"
                  p={6}
                  h="full"
                  border="1px solid"
                  borderColor="gray.200"
                  boxShadow="0 4px 20px rgba(0,0,0,0.04)"
                  _hover={{
                    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                    transform: "translateY(-4px)",
                  }}
                  transition="all 0.3s"
                >
                  <VStack align="start" spacing={5} h="full">
                    <Box>
                      <Text
                        fontSize="md"
                        fontWeight="bold"
                        color="gray.500"
                        mb={2}
                      >
                        Growth
                      </Text>
                      <HStack align="end" spacing={1}>
                        <Text
                          fontSize="4xl"
                          fontWeight="800"
                          color={colors.navy}
                        >
                          $1,500
                        </Text>
                        <Text fontSize="md" color="gray.500" pb={1}>
                          /mo
                        </Text>
                      </HStack>
                      <Text color="gray.600" mt={2} fontSize="sm">
                        2,500 DMs / Month
                      </Text>
                    </Box>

                    <Box w="full" h="1px" bg="gray.100" />

                    <VStack spacing={3} align="start" w="full" flex={1}>
                      {[
                        "Outreach to free communities only",
                        "AI-personalized DMs & 3-step follow-ups",
                        "Basic reporting",
                        "Shared support",
                      ].map((feature, index) => (
                        <HStack key={index} spacing={3} align="start">
                          <Icon
                            as={IoCheckmarkCircle}
                            boxSize={5}
                            color="green.500"
                            mt={0.5}
                          />
                          <Text color="gray.700" fontSize="sm">
                            {feature}
                          </Text>
                        </HStack>
                      ))}
                    </VStack>

                    <Button
                      w="full"
                      size="lg"
                      h={12}
                      bg={colors.navy}
                      color={colors.white}
                      fontWeight="bold"
                      rounded="full"
                      _hover={{ bg: "#0d2240" }}
                    >
                      Start Growth
                    </Button>
                  </VStack>
                </Box>
              </MotionBox>

              {/* Growth + Paid Communities */}
              <MotionBox variants={fadeInUp}>
                <Box
                  bg={colors.white}
                  rounded="3xl"
                  p={6}
                  h="full"
                  border="1px solid"
                  borderColor="gray.200"
                  boxShadow="0 4px 20px rgba(0,0,0,0.04)"
                  _hover={{
                    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                    transform: "translateY(-4px)",
                  }}
                  transition="all 0.3s"
                >
                  <VStack align="start" spacing={5} h="full">
                    <Box>
                      <Text
                        fontSize="md"
                        fontWeight="bold"
                        color="gray.500"
                        mb={2}
                      >
                        Growth + Paid Communities
                      </Text>
                      <HStack align="end" spacing={1}>
                        <Text
                          fontSize="4xl"
                          fontWeight="800"
                          color={colors.navy}
                        >
                          $2,000
                        </Text>
                        <Text fontSize="md" color="gray.500" pb={1}>
                          /mo
                        </Text>
                      </HStack>
                      <Text color="gray.600" mt={2} fontSize="sm">
                        2,500 DMs / Month
                      </Text>
                    </Box>

                    <Box w="full" h="1px" bg="gray.100" />

                    <VStack spacing={3} align="start" w="full" flex={1}>
                      {[
                        "Adds paid-community targeting for high-intent leads",
                        "Ideal for testing results",
                        "AI-personalized DMs & 3-step follow-ups",
                        "Basic reporting",
                      ].map((feature, index) => (
                        <HStack key={index} spacing={3} align="start">
                          <Icon
                            as={IoCheckmarkCircle}
                            boxSize={5}
                            color="green.500"
                            mt={0.5}
                          />
                          <Text color="gray.700" fontSize="sm">
                            {feature}
                          </Text>
                        </HStack>
                      ))}
                    </VStack>

                    <Button
                      w="full"
                      size="lg"
                      h={12}
                      bg={colors.navy}
                      color={colors.white}
                      fontWeight="bold"
                      rounded="full"
                      _hover={{ bg: "#0d2240" }}
                    >
                      Upgrade Now
                    </Button>
                  </VStack>
                </Box>
              </MotionBox>

              {/* Scale Plan — Featured */}
              <MotionBox variants={fadeInUp}>
                <Box
                  bg={`linear-gradient(145deg, ${colors.navy} 0%, #0d2240 100%)`}
                  rounded="3xl"
                  p={6}
                  h="full"
                  position="relative"
                  overflow="hidden"
                  transform={{ xl: "scale(1.05)" }}
                  zIndex={2}
                  boxShadow="0 30px 60px rgba(10, 26, 47, 0.3)"
                >
                  {/* Glow */}
                  <Box
                    position="absolute"
                    top={-20}
                    right={-20}
                    w="200px"
                    h="200px"
                    bg={`radial-gradient(circle, ${colors.gold}40 0%, transparent 60%)`}
                  />

                  {/* Popular badge */}
                  <Box
                    position="absolute"
                    top={4}
                    right={4}
                    bg={colors.gold}
                    color={colors.navy}
                    px={3}
                    py={1}
                    rounded="full"
                    fontSize="xs"
                    fontWeight="bold"
                  >
                    MOST POPULAR
                  </Box>

                  <VStack
                    align="start"
                    spacing={5}
                    h="full"
                    position="relative"
                    zIndex={1}
                  >
                    <Box>
                      <Text
                        fontSize="md"
                        fontWeight="bold"
                        color={colors.gold}
                        mb={2}
                      >
                        Scale
                      </Text>
                      <HStack align="end" spacing={1}>
                        <Text
                          fontSize="4xl"
                          fontWeight="800"
                          color={colors.white}
                        >
                          $2,500
                        </Text>
                        <Text fontSize="md" color="gray.400" pb={1}>
                          /mo
                        </Text>
                      </HStack>
                      <Text color="gray.400" mt={2} fontSize="sm">
                        5,000 DMs / Month
                      </Text>
                    </Box>

                    <Box w="full" h="1px" bg="whiteAlpha.200" />

                    <VStack spacing={3} align="start" w="full" flex={1}>
                      {[
                        "Paid communities included",
                        "Advanced targeting & segmentation",
                        "Partial inbox handling",
                        "Script A/B testing",
                        "Weekly optimization",
                      ].map((feature, index) => (
                        <HStack key={index} spacing={3} align="start">
                          <Icon
                            as={IoCheckmarkCircle}
                            boxSize={5}
                            color={colors.gold}
                            mt={0.5}
                          />
                          <Text color="gray.300" fontSize="sm">
                            {feature}
                          </Text>
                        </HStack>
                      ))}
                    </VStack>

                    <Button
                      w="full"
                      size="lg"
                      h={12}
                      bg={colors.gold}
                      color={colors.navy}
                      fontWeight="bold"
                      rounded="full"
                      _hover={{ bg: "#e5c04a", transform: "translateY(-2px)" }}
                      transition="all 0.3s"
                    >
                      Go Scale
                    </Button>
                  </VStack>
                </Box>
              </MotionBox>

              {/* Elite Plan */}
              <MotionBox variants={fadeInUp}>
                <Box
                  bg={colors.white}
                  rounded="3xl"
                  p={6}
                  h="full"
                  border="1px solid"
                  borderColor="gray.200"
                  boxShadow="0 4px 20px rgba(0,0,0,0.04)"
                  _hover={{
                    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                    transform: "translateY(-4px)",
                  }}
                  transition="all 0.3s"
                >
                  <VStack align="start" spacing={5} h="full">
                    <Box>
                      <Text
                        fontSize="md"
                        fontWeight="bold"
                        color="gray.500"
                        mb={2}
                      >
                        Elite
                      </Text>
                      <HStack align="end" spacing={1}>
                        <Text
                          fontSize="4xl"
                          fontWeight="800"
                          color={colors.navy}
                        >
                          $4,000
                        </Text>
                        <Text fontSize="md" color="gray.500" pb={1}>
                          /mo
                        </Text>
                      </HStack>
                      <Text color="gray.600" mt={2} fontSize="sm">
                        10,000 DMs / Month
                      </Text>
                    </Box>

                    <Box w="full" h="1px" bg="gray.100" />

                    <VStack spacing={3} align="start" w="full" flex={1}>
                      {[
                        "Full inbox closing & lead nurturing",
                        "Dedicated account manager",
                        "Funnel optimization & creative studio",
                        "Priority campaign deployment",
                        "Skool-only outreach",
                      ].map((feature, index) => (
                        <HStack key={index} spacing={3} align="start">
                          <Icon
                            as={IoCheckmarkCircle}
                            boxSize={5}
                            color="green.500"
                            mt={0.5}
                          />
                          <Text color="gray.700" fontSize="sm">
                            {feature}
                          </Text>
                        </HStack>
                      ))}
                    </VStack>

                    <Button
                      w="full"
                      size="lg"
                      h={12}
                      bg={colors.navy}
                      color={colors.white}
                      fontWeight="bold"
                      rounded="full"
                      _hover={{ bg: "#0d2240" }}
                    >
                      Go Elite
                    </Button>
                  </VStack>
                </Box>
              </MotionBox>

              {/* Elite + Omni-Channel */}
              <MotionBox variants={fadeInUp}>
                <Box
                  bg={colors.white}
                  rounded="3xl"
                  p={6}
                  h="full"
                  border="2px solid"
                  borderColor={colors.gold}
                  boxShadow="0 4px 20px rgba(0,0,0,0.04)"
                  _hover={{
                    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                    transform: "translateY(-4px)",
                  }}
                  transition="all 0.3s"
                >
                  <VStack align="start" spacing={5} h="full">
                    <Box>
                      <Text
                        fontSize="md"
                        fontWeight="bold"
                        color={colors.gold}
                        mb={2}
                      >
                        Elite + Omni-Channel
                      </Text>
                      <HStack align="end" spacing={1}>
                        <Text
                          fontSize="4xl"
                          fontWeight="800"
                          color={colors.navy}
                        >
                          $5,500
                        </Text>
                        <Text fontSize="md" color="gray.500" pb={1}>
                          /mo
                        </Text>
                      </HStack>
                      <Text color="gray.600" mt={2} fontSize="sm">
                        10,000+ DMs / Month
                      </Text>
                    </Box>

                    <Box w="full" h="1px" bg="gray.100" />

                    <VStack spacing={3} align="start" w="full" flex={1}>
                      {[
                        "Everything in Elite",
                        "Extended reach across LinkedIn, X, IG",
                        "Full inbox closing across all channels",
                        "Maximum pipeline domination",
                      ].map((feature, index) => (
                        <HStack key={index} spacing={3} align="start">
                          <Icon
                            as={IoCheckmarkCircle}
                            boxSize={5}
                            color="green.500"
                            mt={0.5}
                          />
                          <Text color="gray.700" fontSize="sm">
                            {feature}
                          </Text>
                        </HStack>
                      ))}
                    </VStack>

                    <Button
                      w="full"
                      size="lg"
                      h={12}
                      bg={colors.gold}
                      color={colors.navy}
                      fontWeight="bold"
                      rounded="full"
                      _hover={{ bg: "#e5c04a", transform: "translateY(-2px)" }}
                      transition="all 0.3s"
                    >
                      Go Omni
                    </Button>
                  </VStack>
                </Box>
              </MotionBox>
            </Grid>

            {/* Value Ladder Callouts */}
            <MotionBox variants={fadeInUp} w="full">
              <Grid
                templateColumns={{
                  base: "1fr",
                  md: "repeat(2, 1fr)",
                  lg: "repeat(5, 1fr)",
                }}
                gap={4}
                w="full"
              >
                {[
                  {
                    title: "Start Small, Test Fast",
                    desc: "Growth packages let you test your offer and targeting with minimal risk.",
                  },
                  {
                    title: "Scale Smart",
                    desc: "5,000 DMs + advanced features make Scale the obvious choice for serious pipeline growth.",
                  },
                  {
                    title: "Take Over Your Pipeline",
                    desc: "10,000 DMs and full inbox management make Elite a complete done-for-you system.",
                  },
                  {
                    title: "Dominate Multi-Platform",
                    desc: "Elite + Omni-Channel gives you maximum reach across Skool, LinkedIn, X, and IG.",
                  },
                  {
                    title: "Price per Lead Drops",
                    desc: "More DMs + high-intent targeting = lower cost per lead and higher ROI.",
                  },
                ].map((item, index) => (
                  <Box
                    key={index}
                    bg={colors.white}
                    rounded="xl"
                    p={5}
                    border="1px solid"
                    borderColor="gray.100"
                  >
                    <Text
                      fontWeight="bold"
                      color={colors.navy}
                      mb={2}
                      fontSize="sm"
                    >
                      {item.title}
                    </Text>
                    <Text color="gray.600" fontSize="xs" lineHeight="1.6">
                      {item.desc}
                    </Text>
                  </Box>
                ))}
              </Grid>
            </MotionBox>

            {/* Why Our Packages Work */}
            <MotionBox variants={fadeInUp} w="full">
              <Box
                bg={colors.white}
                rounded="2xl"
                p={{ base: 6, md: 10 }}
                border="1px solid"
                borderColor="gray.100"
              >
                <Heading
                  as="h3"
                  fontSize={{ base: "xl", md: "2xl" }}
                  fontWeight="bold"
                  color={colors.navy}
                  mb={6}
                  textAlign="center"
                >
                  Why Our Packages Work
                </Heading>
                <Grid
                  templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
                  gap={4}
                >
                  {[
                    "Each step doubles your outreach and results — ROI is clear.",
                    "Paid-community targeting ensures you reach real buyers, not just window-shoppers.",
                    "AI + human oversight maximizes conversions with minimal effort.",
                    "Flexible pricing allows testing ($1,500 → $2,000) or going all-in ($2,500 → $4,000 / $5,500).",
                    "Optional omni-channel is only for clients who want maximum scale.",
                  ].map((item, index) => (
                    <HStack key={index} spacing={3} align="start">
                      <Icon
                        as={IoCheckmarkCircle}
                        boxSize={5}
                        color={colors.gold}
                        mt={0.5}
                      />
                      <Text color="gray.700" fontSize="sm">
                        {item}
                      </Text>
                    </HStack>
                  ))}
                </Grid>
              </Box>
            </MotionBox>

            {/* CTA Section */}
            <MotionBox variants={fadeInUp} textAlign="center">
              <Heading
                as="h3"
                fontSize={{ base: "2xl", md: "3xl" }}
                fontWeight="bold"
                color={colors.navy}
                mb={8}
              >
                Start Filling Your Pipeline Today
              </Heading>
              <HStack spacing={4} justify="center" flexWrap="wrap" gap={4}>
                <Button
                  size="lg"
                  h={14}
                  px={8}
                  bg={colors.navy}
                  color={colors.white}
                  fontWeight="bold"
                  rounded="full"
                  _hover={{ bg: "#0d2240" }}
                >
                  Start Growth
                </Button>
                <Button
                  size="lg"
                  h={14}
                  px={8}
                  bg={colors.navy}
                  color={colors.white}
                  fontWeight="bold"
                  rounded="full"
                  _hover={{ bg: "#0d2240" }}
                >
                  Upgrade to Scale
                </Button>
                <Button
                  size="lg"
                  h={14}
                  px={8}
                  bg={colors.gold}
                  color={colors.navy}
                  fontWeight="bold"
                  rounded="full"
                  _hover={{ bg: "#e5c04a" }}
                >
                  Go Elite
                </Button>
                <Button
                  size="lg"
                  h={14}
                  px={8}
                  bg={colors.gold}
                  color={colors.navy}
                  fontWeight="bold"
                  rounded="full"
                  _hover={{ bg: "#e5c04a" }}
                >
                  Go Omni
                </Button>
              </HStack>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          GUARANTEE SECTION — Full Width
      ═══════════════════════════════════════════════════════════════════ */}
      <Box
        py={{ base: 20, lg: 24 }}
        bg={colors.navy}
        position="relative"
        overflow="hidden"
      >
        {/* Glow */}
        <Box
          position="absolute"
          top="50%"
          left="50%"
          transform="translate(-50%, -50%)"
          w="600px"
          h="600px"
          bg={`radial-gradient(circle, ${colors.gold}15 0%, transparent 50%)`}
        />

        <Container
          maxW="900px"
          px={{ base: 6, md: 12 }}
          position="relative"
          zIndex={1}
        >
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            spacing={8}
            textAlign="center"
          >
            <MotionBox variants={scaleIn}>
              <Box
                w={20}
                h={20}
                rounded="full"
                bg={`${colors.gold}20`}
                display="flex"
                alignItems="center"
                justifyContent="center"
                mx="auto"
              >
                <Icon as={IoShieldCheckmark} boxSize={10} color={colors.gold} />
              </Box>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <Heading
                as="h2"
                fontSize={{ base: "2xl", md: "4xl", lg: "5xl" }}
                fontWeight="800"
                color={colors.white}
                lineHeight="1.2"
              >
                Our Guarantee: Results or We Work Free
              </Heading>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color="gray.400"
                maxW="600px"
                mx="auto"
              >
                If we don&apos;t book at least 10 qualified calls in your first
                60 days, we&apos;ll keep working for free until we do.
              </Text>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          FINAL CTA SECTION
      ═══════════════════════════════════════════════════════════════════ */}
      <Box py={{ base: 24, lg: 32 }} bg={colors.white} position="relative">
        {/* Subtle gradient */}
        <Box
          position="absolute"
          inset={0}
          bg={`linear-gradient(180deg, ${colors.white} 0%, ${colors.softGray} 100%)`}
        />

        <Container
          maxW="800px"
          px={{ base: 6, md: 12 }}
          position="relative"
          zIndex={1}
        >
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            spacing={8}
            textAlign="center"
          >
            <MotionBox variants={fadeInUp}>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                fontWeight="800"
                color={colors.navy}
                lineHeight="1.2"
              >
                Ready to Fill Your Calendar with
                <br />
                <Box as="span" color={colors.gold}>
                  Qualified Calls?
                </Box>
              </Heading>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color="gray.600"
                maxW="500px"
              >
                Join the businesses already using Skool communities as their
                secret weapon for predictable growth.
              </Text>
            </MotionBox>

            <MotionBox variants={fadeInUp} pt={4}>
              <Button
                size="lg"
                h={18}
                py={8}
                px={12}
                bg={`linear-gradient(135deg, ${colors.navy} 0%, #1e3a5f 100%)`}
                color={colors.white}
                fontSize="lg"
                fontWeight="bold"
                rounded="full"
                _hover={{
                  transform: "translateY(-3px) scale(1.02)",
                  boxShadow: `0 25px 50px rgba(10, 26, 47, 0.3), 0 0 0 4px ${colors.gold}30`,
                }}
                transition="all 0.3s"
                boxShadow={`0 15px 40px rgba(10, 26, 47, 0.2)`}
                rightIcon={<BsArrowRight />}
              >
                Book Your Strategy Call
              </Button>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          FOOTER — 3 Column
      ═══════════════════════════════════════════════════════════════════ */}
      <Box py={16} bg={colors.navy}>
        <Container maxW="1200px" px={{ base: 6, md: 12 }}>
          <Grid
            templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }}
            gap={12}
          >
            {/* Brand */}
            <VStack align={{ base: "center", md: "start" }} spacing={4}>
              <Heading
                as="h3"
                fontSize="xl"
                fontWeight="bold"
                color={colors.white}
              >
                Pipeline
              </Heading>
              <Text
                color="gray.500"
                fontSize="sm"
                maxW="250px"
                textAlign={{ base: "center", md: "left" }}
              >
                The #1 Skool lead acquisition agency. Turning communities into
                clients.
              </Text>
            </VStack>

            {/* Links */}
            <VStack align={{ base: "center", md: "start" }} spacing={4}>
              <Text
                fontWeight="bold"
                color="gray.400"
                fontSize="sm"
                textTransform="uppercase"
                letterSpacing="wide"
              >
                Company
              </Text>
              <VStack align={{ base: "center", md: "start" }} spacing={2}>
                {["About", "How It Works", "Pricing", "Contact"].map((link) => (
                  <Link
                    key={link}
                    color="gray.500"
                    fontSize="sm"
                    _hover={{ color: colors.gold }}
                  >
                    {link}
                  </Link>
                ))}
              </VStack>
            </VStack>

            {/* Social */}
            <VStack align={{ base: "center", md: "start" }} spacing={4}>
              <Text
                fontWeight="bold"
                color="gray.400"
                fontSize="sm"
                textTransform="uppercase"
                letterSpacing="wide"
              >
                Connect
              </Text>
              <HStack spacing={4}>
                <Link _hover={{ color: colors.gold }}>
                  <Icon as={IoLogoTwitter} boxSize={5} color="gray.500" />
                </Link>
                <Link _hover={{ color: colors.gold }}>
                  <Icon as={IoLogoLinkedin} boxSize={5} color="gray.500" />
                </Link>
                <Link _hover={{ color: colors.gold }}>
                  <Icon as={IoMail} boxSize={5} color="gray.500" />
                </Link>
              </HStack>
            </VStack>
          </Grid>

          {/* Bottom bar */}
          <Box
            mt={12}
            pt={8}
            borderTop="1px solid"
            borderColor="whiteAlpha.100"
          >
            <HStack justify="space-between" flexWrap="wrap" gap={4}>
              <Text color="gray.600" fontSize="sm">
                © 2024 Pipeline. All rights reserved.
              </Text>
              <HStack spacing={6}>
                <Link
                  color="gray.600"
                  fontSize="sm"
                  _hover={{ color: colors.gold }}
                >
                  Privacy
                </Link>
                <Link
                  color="gray.600"
                  fontSize="sm"
                  _hover={{ color: colors.gold }}
                >
                  Terms
                </Link>
              </HStack>
            </HStack>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
