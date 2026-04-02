"use client";

import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Icon,
  SimpleGrid,
  Grid,
  Link,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import {
  IoCheckmarkCircle,
  IoCloseCircle,
  IoShieldCheckmark,
} from "react-icons/io5";
import { BsArrowRight } from "react-icons/bs";
import {
  FiSearch,
  FiMessageCircle,
  FiRepeat,
  FiCalendar,
} from "react-icons/fi";

const MotionBox = motion.create(Box);
const MotionVStack = motion.create(VStack);

const colors = {
  navy: "#0A1A2F",
  gold: "#D4AF37",
  white: "#FFFFFF",
  softGray: "#F6F7F9",
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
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

const CAL_LINK = "#book"; // Replace with your actual booking link

export default function LandingPage() {
  return (
    <Box bg={colors.white} overflowX="hidden">
      {/* ═══════════════════════════════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════════════════════════════ */}
      <Box
        position="relative"
        minH="100vh"
        display="flex"
        alignItems="center"
        py={{ base: 24, lg: 32 }}
        overflow="hidden"
      >
        <Box
          position="absolute"
          inset={0}
          bg={`linear-gradient(135deg, ${colors.softGray} 0%, ${colors.white} 50%, #f0f4ff 100%)`}
          zIndex={0}
        />
        <Box
          position="absolute"
          top="-10%"
          right="10%"
          w="600px"
          h="600px"
          bg={`radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 70%)`}
          zIndex={0}
        />

        <Container
          maxW="900px"
          px={{ base: 6, md: 12 }}
          position="relative"
          zIndex={1}
        >
          <MotionVStack
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            spacing={8}
            align="center"
            textAlign="center"
          >
            <MotionBox variants={fadeInUp}>
              <Heading
                as="h1"
                fontSize={{ base: "3xl", md: "5xl", lg: "6xl" }}
                fontWeight="800"
                lineHeight="1.1"
                letterSpacing="-0.02em"
                color={colors.navy}
              >
                Get{" "}
                <Box as="span" color={colors.gold}>
                  10–30 Qualified Sales Calls
                </Box>{" "}
                Per Month From Skool Communities
              </Heading>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color="gray.600"
                lineHeight="1.8"
                maxW="640px"
              >
                We start conversations with high-intent buyers inside Skool and
                book calls directly on your calendar — so you can focus on
                closing.
              </Text>
            </MotionBox>

            <MotionBox variants={fadeInUp} pt={4}>
              <Button
                as="a"
                href={CAL_LINK}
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
                  boxShadow: "0 20px 40px rgba(10, 26, 47, 0.25)",
                }}
                transition="all 0.3s"
                boxShadow="0 10px 30px rgba(10, 26, 47, 0.15)"
                rightIcon={<BsArrowRight />}
              >
                See How It Works
              </Button>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <Text
                fontSize="sm"
                color="gray.400"
                fontStyle="italic"
              >
                Currently testing with a small number of clients — results
                depend on your offer and sales process.
              </Text>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          PROBLEM SECTION
      ═══════════════════════════════════════════════════════════════════ */}
      <Box py={{ base: 20, lg: 28 }} bg={colors.white}>
        <Container maxW="800px" px={{ base: 6, md: 12 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={10}
            textAlign="center"
          >
            <MotionBox variants={fadeInUp}>
              <Text
                fontSize="sm"
                fontWeight="bold"
                color={colors.gold}
                textTransform="uppercase"
                letterSpacing="widest"
                mb={4}
              >
                The Problem
              </Text>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl" }}
                fontWeight="800"
                color={colors.navy}
                lineHeight="1.2"
              >
                Getting Clients Shouldn&apos;t Be This Hard
              </Heading>
            </MotionBox>

            <MotionBox variants={fadeInUp} w="full">
              <VStack spacing={4} align="start" maxW="480px" mx="auto">
                {[
                  "Cold email gets ignored",
                  "Ads are expensive and inconsistent",
                  "Content takes months to work",
                  "Referrals aren't predictable",
                ].map((item, i) => (
                  <HStack key={i} spacing={3}>
                    <Icon as={IoCloseCircle} color="red.400" boxSize={5} />
                    <Text fontSize="lg" color="gray.700">
                      {item}
                    </Text>
                  </HStack>
                ))}
              </VStack>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <Text
                fontSize="lg"
                color="gray.600"
                lineHeight="1.8"
                maxW="600px"
              >
                Meanwhile, thousands of your ideal clients are already inside
                Skool communities —{" "}
                <Box as="span" fontWeight="bold" color={colors.navy}>
                  actively looking for solutions.
                </Box>
              </Text>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          OPPORTUNITY SECTION
      ═══════════════════════════════════════════════════════════════════ */}
      <Box py={{ base: 20, lg: 28 }} bg={colors.softGray}>
        <Container maxW="900px" px={{ base: 6, md: 12 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={12}
            textAlign="center"
          >
            <MotionBox variants={fadeInUp}>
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
                fontSize={{ base: "3xl", md: "4xl" }}
                fontWeight="800"
                color={colors.navy}
                lineHeight="1.2"
              >
                Why Skool Is a Goldmine for{" "}
                <Box as="span" color={colors.gold}>
                  High-Ticket Clients
                </Box>
              </Heading>
            </MotionBox>

            <SimpleGrid
              columns={{ base: 1, md: 2 }}
              spacing={6}
              w="full"
              maxW="700px"
            >
              {[
                "Members pay monthly → they're serious",
                "They're actively learning and investing",
                "Direct access via DMs (no gatekeepers)",
                "Almost no competition vs email/LinkedIn",
              ].map((item, i) => (
                <MotionBox key={i} variants={fadeInUp}>
                  <HStack
                    spacing={3}
                    bg={colors.white}
                    p={5}
                    rounded="xl"
                    border="1px solid"
                    borderColor="gray.100"
                    boxShadow="0 2px 8px rgba(0,0,0,0.04)"
                  >
                    <Icon
                      as={IoCheckmarkCircle}
                      color={colors.gold}
                      boxSize={6}
                      flexShrink={0}
                    />
                    <Text
                      fontSize="md"
                      fontWeight="medium"
                      color={colors.navy}
                    >
                      {item}
                    </Text>
                  </HStack>
                </MotionBox>
              ))}
            </SimpleGrid>
          </MotionVStack>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          HOW IT WORKS
      ═══════════════════════════════════════════════════════════════════ */}
      <Box py={{ base: 20, lg: 28 }} bg={colors.white}>
        <Container maxW="1000px" px={{ base: 6, md: 12 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={16}
          >
            <MotionBox variants={fadeInUp} textAlign="center">
              <Text
                fontSize="sm"
                fontWeight="bold"
                color={colors.gold}
                textTransform="uppercase"
                letterSpacing="widest"
                mb={4}
              >
                The Process
              </Text>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl" }}
                fontWeight="800"
                color={colors.navy}
                lineHeight="1.2"
              >
                How We Turn Conversations Into Calls
              </Heading>
            </MotionBox>

            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8} w="full">
              {[
                {
                  step: "01",
                  icon: FiSearch,
                  title: "Find Your Buyers",
                  description:
                    "We identify Skool communities filled with your ideal clients.",
                },
                {
                  step: "02",
                  icon: FiMessageCircle,
                  title: "Start Conversations",
                  description:
                    "We send personalized messages that feel natural and relevant.",
                },
                {
                  step: "03",
                  icon: FiRepeat,
                  title: "Follow Up",
                  description:
                    "We handle replies and continue conversations so no lead is lost.",
                },
                {
                  step: "04",
                  icon: FiCalendar,
                  title: "Book Calls",
                  description:
                    "Qualified prospects are booked directly onto your calendar.",
                },
              ].map((item, i) => (
                <MotionBox key={i} variants={fadeInUp}>
                  <Box
                    bg={colors.softGray}
                    rounded="2xl"
                    p={8}
                    h="full"
                    border="1px solid"
                    borderColor="gray.100"
                    _hover={{
                      boxShadow: "0 12px 30px rgba(0,0,0,0.06)",
                      transform: "translateY(-2px)",
                    }}
                    transition="all 0.3s"
                  >
                    <HStack spacing={4} mb={4}>
                      <Box
                        w={12}
                        h={12}
                        rounded="full"
                        bg={`${colors.gold}18`}
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                      >
                        <Icon
                          as={item.icon}
                          boxSize={5}
                          color={colors.gold}
                        />
                      </Box>
                      <Text
                        fontSize="sm"
                        fontWeight="bold"
                        color={colors.gold}
                      >
                        Step {item.step}
                      </Text>
                    </HStack>
                    <Heading
                      as="h3"
                      fontSize="xl"
                      fontWeight="bold"
                      color={colors.navy}
                      mb={2}
                    >
                      {item.title}
                    </Heading>
                    <Text color="gray.600" lineHeight="1.7">
                      {item.description}
                    </Text>
                  </Box>
                </MotionBox>
              ))}
            </SimpleGrid>
          </MotionVStack>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          RESULTS SECTION
      ═══════════════════════════════════════════════════════════════════ */}
      <Box py={{ base: 20, lg: 28 }} bg={colors.navy} position="relative">
        <Box
          position="absolute"
          top="50%"
          left="50%"
          transform="translate(-50%, -50%)"
          w="800px"
          h="800px"
          bg={`radial-gradient(circle, rgba(212, 175, 55, 0.06) 0%, transparent 60%)`}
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
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={8}
            textAlign="center"
          >
            <MotionBox variants={fadeInUp}>
              <Text
                fontSize="sm"
                fontWeight="bold"
                color={colors.gold}
                textTransform="uppercase"
                letterSpacing="widest"
                mb={4}
              >
                Results
              </Text>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl" }}
                fontWeight="800"
                color={colors.white}
                lineHeight="1.2"
              >
                What You Can Expect
              </Heading>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <Box
                bg="whiteAlpha.100"
                rounded="2xl"
                p={{ base: 8, md: 12 }}
                border="1px solid"
                borderColor="whiteAlpha.200"
              >
                <Text
                  fontSize={{ base: "4xl", md: "6xl" }}
                  fontWeight="800"
                  color={colors.gold}
                  lineHeight="1"
                  mb={3}
                >
                  10–30
                </Text>
                <Text
                  fontSize={{ base: "xl", md: "2xl" }}
                  fontWeight="bold"
                  color={colors.white}
                  mb={4}
                >
                  qualified sales calls per month
                </Text>
                <Text fontSize="lg" color="whiteAlpha.700" lineHeight="1.7">
                  from Skool communities
                </Text>
                <Box
                  mt={6}
                  pt={6}
                  borderTop="1px solid"
                  borderColor="whiteAlpha.200"
                >
                  <Text fontSize="md" color="whiteAlpha.600" lineHeight="1.7">
                    If your offer is proven, this typically turns into{" "}
                    <Box as="span" fontWeight="bold" color={colors.gold}>
                      2–6 new clients per month
                    </Box>
                    .
                  </Text>
                </Box>
              </Box>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          WHO THIS IS FOR / NOT FOR
      ═══════════════════════════════════════════════════════════════════ */}
      <Box py={{ base: 20, lg: 28 }} bg={colors.white}>
        <Container maxW="1000px" px={{ base: 6, md: 12 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={16}
          >
            <MotionBox variants={fadeInUp} textAlign="center">
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl" }}
                fontWeight="800"
                color={colors.navy}
                lineHeight="1.2"
              >
                Is This For You?
              </Heading>
            </MotionBox>

            <Grid
              templateColumns={{ base: "1fr", md: "1fr 1fr" }}
              gap={8}
              w="full"
            >
              {/* FOR */}
              <MotionBox variants={fadeInUp}>
                <Box
                  bg={colors.softGray}
                  rounded="2xl"
                  p={8}
                  h="full"
                  border="1px solid"
                  borderColor="gray.100"
                >
                  <Heading
                    as="h3"
                    fontSize="xl"
                    fontWeight="bold"
                    color={colors.navy}
                    mb={6}
                  >
                    This Is For You If You…
                  </Heading>
                  <VStack spacing={4} align="start">
                    {[
                      "Sell a $1,000+ offer",
                      "Need more consistent leads",
                      "Want a new channel (without ads)",
                      "Are already closing or ready to",
                    ].map((item, i) => (
                      <HStack key={i} spacing={3}>
                        <Icon
                          as={IoCheckmarkCircle}
                          color="green.400"
                          boxSize={5}
                        />
                        <Text color="gray.700">{item}</Text>
                      </HStack>
                    ))}
                  </VStack>
                </Box>
              </MotionBox>

              {/* NOT FOR */}
              <MotionBox variants={fadeInUp}>
                <Box
                  bg={colors.softGray}
                  rounded="2xl"
                  p={8}
                  h="full"
                  border="1px solid"
                  borderColor="gray.100"
                >
                  <Heading
                    as="h3"
                    fontSize="xl"
                    fontWeight="bold"
                    color={colors.navy}
                    mb={6}
                  >
                    This Is Not For You If…
                  </Heading>
                  <VStack spacing={4} align="start">
                    {[
                      "You're a beginner without an offer",
                      "You sell low-ticket (< $1,000)",
                      "You're not ready to take sales calls",
                    ].map((item, i) => (
                      <HStack key={i} spacing={3}>
                        <Icon
                          as={IoCloseCircle}
                          color="red.400"
                          boxSize={5}
                        />
                        <Text color="gray.700">{item}</Text>
                      </HStack>
                    ))}
                  </VStack>
                </Box>
              </MotionBox>
            </Grid>
          </MotionVStack>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          MICRO CTA
      ═══════════════════════════════════════════════════════════════════ */}
      <Box py={{ base: 16, lg: 20 }} bg={colors.softGray}>
        <Container maxW="700px" px={{ base: 6, md: 12 }}>
          <MotionBox
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            textAlign="center"
          >
            <Text
              fontSize={{ base: "xl", md: "2xl" }}
              fontWeight="bold"
              color={colors.navy}
              mb={6}
            >
              Want to see how this would work for your specific offer?
            </Text>
            <Button
              as="a"
              href={CAL_LINK}
              size="lg"
              h={14}
              px={10}
              bg={`linear-gradient(135deg, ${colors.navy} 0%, #1e3a5f 100%)`}
              color={colors.white}
              fontSize="md"
              fontWeight="bold"
              rounded="full"
              _hover={{
                transform: "translateY(-2px)",
                boxShadow: "0 16px 32px rgba(10, 26, 47, 0.2)",
              }}
              transition="all 0.3s"
              boxShadow="0 8px 24px rgba(10, 26, 47, 0.12)"
              rightIcon={<BsArrowRight />}
            >
              Book a Call
            </Button>
          </MotionBox>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          PRICING SECTION
      ═══════════════════════════════════════════════════════════════════ */}
      <Box py={{ base: 20, lg: 28 }} bg={colors.white}>
        <Container maxW="700px" px={{ base: 6, md: 12 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={10}
            textAlign="center"
          >
            <MotionBox variants={fadeInUp}>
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
                fontSize={{ base: "3xl", md: "4xl" }}
                fontWeight="800"
                color={colors.navy}
                lineHeight="1.2"
              >
                Simple, Performance-Focused Pricing
              </Heading>
            </MotionBox>

            <MotionBox variants={fadeInUp} w="full">
              <Box
                bg={colors.white}
                rounded="2xl"
                p={{ base: 8, md: 10 }}
                border="1px solid"
                borderColor="gray.100"
                boxShadow="0 8px 30px rgba(0,0,0,0.06)"
              >
                <VStack spacing={6}>
                  <Box>
                    <Text
                      fontSize="lg"
                      fontWeight="bold"
                      color={colors.navy}
                      mb={1}
                    >
                      Test Month
                    </Text>
                    <Text
                      fontSize={{ base: "4xl", md: "5xl" }}
                      fontWeight="800"
                      color={colors.gold}
                      lineHeight="1"
                    >
                      $500
                    </Text>
                    <Text fontSize="sm" color="gray.500" mt={2}>
                      Try it out with zero long-term commitment
                    </Text>
                  </Box>

                  <Box
                    w="full"
                    h="1px"
                    bg="gray.100"
                  />

                  <Box>
                    <Text
                      fontSize="lg"
                      fontWeight="bold"
                      color={colors.navy}
                      mb={1}
                    >
                      Ongoing
                    </Text>
                    <Text
                      fontSize={{ base: "4xl", md: "5xl" }}
                      fontWeight="800"
                      color={colors.navy}
                      lineHeight="1"
                    >
                      $1,500
                      <Text as="span" fontSize="lg" fontWeight="medium" color="gray.500">
                        /mo
                      </Text>
                    </Text>
                    <Text fontSize="sm" color="gray.500" mt={2}>
                      If it works, continue and scale
                    </Text>
                  </Box>
                </VStack>
              </Box>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          RISK REVERSAL
      ═══════════════════════════════════════════════════════════════════ */}
      <Box py={{ base: 20, lg: 28 }} bg={colors.white}>
        <Container maxW="700px" px={{ base: 6, md: 12 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={8}
            textAlign="center"
          >
            <MotionBox variants={fadeInUp}>
              <Icon
                as={IoShieldCheckmark}
                boxSize={12}
                color={colors.gold}
                mb={4}
              />
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl" }}
                fontWeight="800"
                color={colors.navy}
                lineHeight="1.2"
              >
                Low Risk. High Upside.
              </Heading>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color="gray.600"
                lineHeight="1.8"
                maxW="540px"
              >
                If we don&apos;t generate traction in the first 30 days,
                I&apos;ll keep working with you at no extra cost until we do
                — no risk on your side.
              </Text>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          FINAL CTA
      ═══════════════════════════════════════════════════════════════════ */}
      <Box
        py={{ base: 24, lg: 32 }}
        bg={colors.navy}
        position="relative"
        overflow="hidden"
      >
        <Box
          position="absolute"
          top="50%"
          left="50%"
          transform="translate(-50%, -50%)"
          w="1000px"
          h="1000px"
          bg={`radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 60%)`}
        />

        <Container
          maxW="700px"
          px={{ base: 6, md: 12 }}
          position="relative"
          zIndex={1}
        >
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={8}
            textAlign="center"
          >
            <MotionBox variants={fadeInUp}>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                fontWeight="800"
                color={colors.white}
                lineHeight="1.15"
              >
                Ready to Turn Skool Into a{" "}
                <Box as="span" color={colors.gold}>
                  Client Machine?
                </Box>
              </Heading>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color="whiteAlpha.800"
                lineHeight="1.8"
              >
                Let&apos;s map out how this would work for your offer.
              </Text>
            </MotionBox>

            <MotionBox variants={fadeInUp} pt={4}>
              <Button
                as="a"
                href={CAL_LINK}
                size="lg"
                h={16}
                px={12}
                bg={colors.gold}
                color={colors.navy}
                fontSize="lg"
                fontWeight="bold"
                rounded="full"
                _hover={{
                  transform: "translateY(-3px)",
                  boxShadow: `0 20px 40px rgba(212, 175, 55, 0.35)`,
                  bg: "#e0be48",
                }}
                transition="all 0.3s"
                boxShadow="0 10px 30px rgba(212, 175, 55, 0.25)"
                rightIcon={<BsArrowRight />}
              >
                Book a Call
              </Button>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════════════════════════ */}
      <Box py={8} bg={colors.navy} borderTop="1px solid" borderColor="whiteAlpha.100">
        <Container maxW="1200px" px={{ base: 6, md: 12 }}>
          <Text fontSize="sm" color="whiteAlpha.400" textAlign="center">
            © {new Date().getFullYear()} Konvo. All rights reserved.
          </Text>
        </Container>
      </Box>
    </Box>
  );
}
