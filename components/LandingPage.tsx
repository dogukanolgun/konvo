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
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { IoCheckmarkCircle, IoCloseCircle } from "react-icons/io5";
import { BsArrowRight } from "react-icons/bs";

const MotionBox = motion.create(Box);
const MotionVStack = motion.create(VStack);

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const CAL_LINK = "#book"; // Replace with your actual booking link

export default function LandingPage() {
  return (
    <Box bg="#fafafa" overflowX="hidden">
      {/* ────────────────────────────────────────────
          HERO
      ──────────────────────────────────────────── */}
      <Box
        as="section"
        minH="100vh"
        display="flex"
        alignItems="center"
        bg="white"
        py={{ base: 24, lg: 0 }}
      >
        <Container maxW="700px" px={{ base: 6, md: 8 }}>
          <MotionVStack
            initial="hidden"
            animate="visible"
            variants={stagger}
            spacing={8}
            align="center"
            textAlign="center"
          >
            <MotionBox variants={fadeInUp}>
              <Heading
                as="h1"
                fontSize={{ base: "36px", md: "52px", lg: "60px" }}
                fontWeight="800"
                lineHeight="1.08"
                letterSpacing="-0.025em"
                color="#111"
              >
                Get 10–30 Qualified Sales Calls Per Month From Skool
              </Heading>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <Text
                fontSize={{ base: "17px", md: "20px" }}
                color="#555"
                lineHeight="1.7"
                maxW="560px"
              >
                We start conversations with high-intent buyers inside Skool and
                turn them into booked calls on your calendar — no ads, no cold
                email.
              </Text>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <VStack spacing={3}>
                <Button
                  as="a"
                  href={CAL_LINK}
                  h={14}
                  px={10}
                  bg="#111"
                  color="white"
                  fontSize="md"
                  fontWeight="bold"
                  rounded="xl"
                  _hover={{
                    bg: "#222",
                    transform: "translateY(-2px)",
                    boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
                  }}
                  transition="all 0.2s"
                  boxShadow="0 4px 12px rgba(0,0,0,0.08)"
                  rightIcon={<BsArrowRight />}
                >
                  Book a Call
                </Button>
                <Text fontSize="13px" color="#999">
                  Takes 15 minutes · No pressure
                </Text>
                <Text fontSize="13px" color="#aaa" fontStyle="italic" mt={1}>
                  Limited spots — currently working with a small number of
                  clients
                </Text>
              </VStack>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* ────────────────────────────────────────────
          PROBLEM
      ──────────────────────────────────────────── */}
      <Box as="section" py={{ base: 24, lg: 32 }} bg="white">
        <Container maxW="600px" px={{ base: 6, md: 8 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            spacing={10}
          >
            <MotionBox variants={fadeInUp} textAlign="center">
              <Heading
                as="h2"
                fontSize={{ base: "28px", md: "40px" }}
                fontWeight="800"
                color="#111"
                lineHeight="1.15"
              >
                Getting Clients Shouldn&apos;t Be This Hard
              </Heading>
            </MotionBox>

            <VStack spacing={5} align="start" w="full">
              {[
                "Cold email gets ignored",
                "Ads are expensive and inconsistent",
                "Content takes months to work",
                "Referrals aren't predictable",
              ].map((item, i) => (
                <MotionBox key={i} variants={fadeInUp} w="full">
                  <HStack spacing={4}>
                    <Box w={2} h={2} rounded="full" bg="#ccc" flexShrink={0} />
                    <Text fontSize="17px" color="#333" lineHeight="1.6">
                      {item}
                    </Text>
                  </HStack>
                </MotionBox>
              ))}
            </VStack>

            <MotionBox variants={fadeInUp}>
              <Text
                fontSize="17px"
                color="#555"
                lineHeight="1.7"
                textAlign="center"
              >
                Meanwhile, thousands of your ideal clients are already inside
                Skool communities —{" "}
                <Box as="span" fontWeight="700" color="#111">
                  actively looking for solutions.
                </Box>
              </Text>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* ────────────────────────────────────────────
          OPPORTUNITY
      ──────────────────────────────────────────── */}
      <Box as="section" py={{ base: 24, lg: 32 }} bg="#fafafa">
        <Container maxW="800px" px={{ base: 6, md: 8 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            spacing={12}
          >
            <MotionBox
              variants={fadeInUp}
              textAlign="center"
              maxW="600px"
              mx="auto"
            >
              <Heading
                as="h2"
                fontSize={{ base: "28px", md: "40px" }}
                fontWeight="800"
                color="#111"
                lineHeight="1.15"
              >
                Why Skool Is a Goldmine for High-Ticket Clients
              </Heading>
            </MotionBox>

            <Grid
              templateColumns={{ base: "1fr", md: "1fr 1fr" }}
              gap={5}
              w="full"
            >
              {[
                "Members pay monthly — they're serious",
                "They're actively learning and investing",
                "Direct access via DMs (no gatekeepers)",
                "Almost no competition vs email / LinkedIn",
              ].map((item, i) => (
                <MotionBox key={i} variants={fadeInUp}>
                  <HStack
                    spacing={3}
                    bg="white"
                    p={5}
                    rounded="xl"
                    border="1px solid"
                    borderColor="#eee"
                  >
                    <Icon
                      as={IoCheckmarkCircle}
                      color="#22c55e"
                      boxSize={5}
                      flexShrink={0}
                    />
                    <Text fontSize="15px" fontWeight="500" color="#222">
                      {item}
                    </Text>
                  </HStack>
                </MotionBox>
              ))}
            </Grid>
          </MotionVStack>
        </Container>
      </Box>

      {/* ────────────────────────────────────────────
          PROCESS
      ──────────────────────────────────────────── */}
      <Box as="section" py={{ base: 24, lg: 32 }} bg="white">
        <Container maxW="900px" px={{ base: 6, md: 8 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            spacing={14}
          >
            <MotionBox variants={fadeInUp} textAlign="center">
              <Heading
                as="h2"
                fontSize={{ base: "28px", md: "40px" }}
                fontWeight="800"
                color="#111"
                lineHeight="1.15"
              >
                How We Turn Conversations Into Calls
              </Heading>
            </MotionBox>

            <SimpleGrid
              columns={{ base: 1, md: 2, lg: 4 }}
              spacing={5}
              w="full"
            >
              {[
                {
                  step: "01",
                  title: "Find Your Buyers",
                  desc: "We identify Skool communities filled with your ideal clients.",
                },
                {
                  step: "02",
                  title: "Start Conversations",
                  desc: "We send personalized messages that feel natural and relevant.",
                },
                {
                  step: "03",
                  title: "Follow Up",
                  desc: "We handle replies and continue conversations so no lead is lost.",
                },
                {
                  step: "04",
                  title: "Book Calls",
                  desc: "Qualified prospects are booked directly onto your calendar.",
                },
              ].map((item, i) => (
                <MotionBox key={i} variants={fadeInUp}>
                  <Box
                    bg="#fafafa"
                    rounded="xl"
                    p={6}
                    h="full"
                    border="1px solid"
                    borderColor="#eee"
                  >
                    <Text fontSize="13px" fontWeight="700" color="#aaa" mb={3}>
                      Step {item.step}
                    </Text>
                    <Text
                      fontSize="17px"
                      fontWeight="700"
                      color="#111"
                      mb={2}
                      lineHeight="1.3"
                    >
                      {item.title}
                    </Text>
                    <Text fontSize="14px" color="#666" lineHeight="1.6">
                      {item.desc}
                    </Text>
                  </Box>
                </MotionBox>
              ))}
            </SimpleGrid>
          </MotionVStack>
        </Container>
      </Box>

      {/* ────────────────────────────────────────────
          RESULTS
      ──────────────────────────────────────────── */}
      <Box as="section" py={{ base: 24, lg: 32 }} bg="#fafafa">
        <Container maxW="600px" px={{ base: 6, md: 8 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            spacing={6}
            textAlign="center"
          >
            <MotionBox variants={fadeInUp}>
              <Heading
                as="h2"
                fontSize={{ base: "28px", md: "36px" }}
                fontWeight="800"
                color="#111"
                lineHeight="1.2"
                mb={4}
              >
                What You Can Expect
              </Heading>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <Box
                bg="white"
                rounded="2xl"
                p={{ base: 10, md: 14 }}
                border="1px solid"
                borderColor="#eee"
              >
                <Text
                  fontSize={{ base: "64px", md: "80px" }}
                  fontWeight="800"
                  color="#111"
                  lineHeight="1"
                  mb={2}
                >
                  10–30
                </Text>
                <Text
                  fontSize={{ base: "18px", md: "22px" }}
                  fontWeight="600"
                  color="#333"
                  mb={1}
                >
                  Qualified Sales Calls Per Month
                </Text>
                <Text fontSize="16px" color="#888" fontWeight="500">
                  From Skool
                </Text>

                <Box mt={8} pt={6} borderTop="1px solid" borderColor="#eee">
                  <Text fontSize="15px" color="#666" lineHeight="1.7">
                    If your offer is already converting, this typically turns
                    into{" "}
                    <Box as="span" fontWeight="700" color="#111">
                      2–6 new clients per month
                    </Box>
                    .
                  </Text>
                </Box>

                <Text fontSize="13px" color="#aaa" mt={4}>
                  Best suited for offers priced at $1,000+
                </Text>
              </Box>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* ────────────────────────────────────────────
          QUALIFICATION
      ──────────────────────────────────────────── */}
      <Box as="section" py={{ base: 24, lg: 32 }} bg="white">
        <Container maxW="800px" px={{ base: 6, md: 8 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            spacing={12}
          >
            <MotionBox variants={fadeInUp} textAlign="center">
              <Heading
                as="h2"
                fontSize={{ base: "28px", md: "40px" }}
                fontWeight="800"
                color="#111"
                lineHeight="1.15"
              >
                Is This For You?
              </Heading>
            </MotionBox>

            <Grid
              templateColumns={{ base: "1fr", md: "1fr 1fr" }}
              gap={6}
              w="full"
            >
              <MotionBox variants={fadeInUp}>
                <Box
                  bg="#fafafa"
                  rounded="xl"
                  p={7}
                  h="full"
                  border="1px solid"
                  borderColor="#eee"
                >
                  <Text fontSize="15px" fontWeight="700" color="#111" mb={5}>
                    This is for you if you…
                  </Text>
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
                          color="#22c55e"
                          boxSize={5}
                          flexShrink={0}
                        />
                        <Text fontSize="15px" color="#333">
                          {item}
                        </Text>
                      </HStack>
                    ))}
                  </VStack>
                </Box>
              </MotionBox>

              <MotionBox variants={fadeInUp}>
                <Box
                  bg="#fafafa"
                  rounded="xl"
                  p={7}
                  h="full"
                  border="1px solid"
                  borderColor="#eee"
                >
                  <Text fontSize="15px" fontWeight="700" color="#111" mb={5}>
                    This is NOT for you if…
                  </Text>
                  <VStack spacing={4} align="start">
                    {[
                      "You're a beginner without an offer",
                      "You sell low-ticket (< $1,000)",
                      "You're not ready to take sales calls",
                    ].map((item, i) => (
                      <HStack key={i} spacing={3}>
                        <Icon
                          as={IoCloseCircle}
                          color="#ccc"
                          boxSize={5}
                          flexShrink={0}
                        />
                        <Text fontSize="15px" color="#666">
                          {item}
                        </Text>
                      </HStack>
                    ))}
                  </VStack>
                </Box>
              </MotionBox>
            </Grid>
          </MotionVStack>
        </Container>
      </Box>

      {/* ────────────────────────────────────────────
          MICRO CTA
      ──────────────────────────────────────────── */}
      <Box as="section" py={{ base: 16, lg: 20 }} bg="#fafafa">
        <Container maxW="600px" px={{ base: 6, md: 8 }}>
          <MotionBox
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
            textAlign="center"
          >
            <Text
              fontSize={{ base: "20px", md: "24px" }}
              fontWeight="700"
              color="#111"
              mb={6}
            >
              Want to see how this would work for your specific offer?
            </Text>
            <Button
              as="a"
              href={CAL_LINK}
              h={14}
              px={10}
              bg="#111"
              color="white"
              fontSize="md"
              fontWeight="bold"
              rounded="xl"
              _hover={{
                bg: "#222",
                transform: "translateY(-2px)",
                boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
              }}
              transition="all 0.2s"
              boxShadow="0 4px 12px rgba(0,0,0,0.08)"
              rightIcon={<BsArrowRight />}
            >
              Book a Call
            </Button>
            <Text fontSize="13px" color="#999" mt={3}>
              Takes 2 minutes to book
            </Text>
          </MotionBox>
        </Container>
      </Box>

      {/* ────────────────────────────────────────────
          PRICING
      ──────────────────────────────────────────── */}
      <Box as="section" py={{ base: 24, lg: 32 }} bg="white">
        <Container maxW="700px" px={{ base: 6, md: 8 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            spacing={12}
          >
            <MotionBox variants={fadeInUp} textAlign="center">
              <Heading
                as="h2"
                fontSize={{ base: "28px", md: "40px" }}
                fontWeight="800"
                color="#111"
                lineHeight="1.15"
              >
                Simple, Performance-Focused Pricing
              </Heading>
            </MotionBox>

            <Grid
              templateColumns={{ base: "1fr", md: "1fr 1fr" }}
              gap={5}
              w="full"
            >
              {/* Test Month */}
              <MotionBox variants={fadeInUp}>
                <Box
                  bg="white"
                  rounded="xl"
                  p={7}
                  h="full"
                  border="2px solid"
                  borderColor="#111"
                  position="relative"
                >
                  <Box
                    position="absolute"
                    top={-3}
                    left="50%"
                    transform="translateX(-50%)"
                    bg="#111"
                    color="white"
                    px={3}
                    py={1}
                    rounded="full"
                    fontSize="11px"
                    fontWeight="700"
                    letterSpacing="0.02em"
                  >
                    MOST START HERE
                  </Box>
                  <VStack spacing={4} pt={2}>
                    <Text fontSize="14px" fontWeight="600" color="#888">
                      Test Month
                    </Text>
                    <Text
                      fontSize={{ base: "40px", md: "48px" }}
                      fontWeight="800"
                      color="#111"
                      lineHeight="1"
                    >
                      $500
                    </Text>
                    <Text fontSize="14px" color="#666" fontWeight="500">
                      (test month)
                    </Text>
                    <Text fontSize="14px" color="#888" textAlign="center">
                      Try it risk-free — no long-term commitment
                    </Text>
                  </VStack>
                </Box>
              </MotionBox>

              {/* Ongoing */}
              <MotionBox variants={fadeInUp}>
                <Box
                  bg="#fafafa"
                  rounded="xl"
                  p={7}
                  h="full"
                  border="1px solid"
                  borderColor="#eee"
                >
                  <VStack spacing={4}>
                    <Text fontSize="14px" fontWeight="600" color="#888">
                      Ongoing
                    </Text>
                    <Text
                      fontSize={{ base: "40px", md: "48px" }}
                      fontWeight="800"
                      color="#111"
                      lineHeight="1"
                    >
                      $1,500
                    </Text>
                    <Text fontSize="14px" color="#666" fontWeight="500">
                      /month (ongoing)
                    </Text>
                    <Text fontSize="14px" color="#888" textAlign="center">
                      If it works, continue and scale
                    </Text>
                  </VStack>
                </Box>
              </MotionBox>
            </Grid>

            <MotionBox variants={fadeInUp}>
              <VStack spacing={1}>
                <Text fontSize="13px" color="#aaa" textAlign="center">
                  Cancel anytime. No long-term contracts.
                </Text>
                <Text fontSize="13px" color="#aaa" textAlign="center">
                  Most clients see traction within the first 2–3 weeks.
                </Text>
              </VStack>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* ────────────────────────────────────────────
          GUARANTEE
      ──────────────────────────────────────────── */}
      <Box as="section" py={{ base: 20, lg: 28 }} bg="#fafafa">
        <Container maxW="600px" px={{ base: 6, md: 8 }}>
          <MotionBox
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
          >
            <Box
              bg="white"
              rounded="2xl"
              p={{ base: 10, md: 14 }}
              textAlign="center"
              border="1px solid"
              borderColor="#eee"
            >
              <Text fontSize="28px" mb={5}>
                🛡️
              </Text>
              <Text
                fontSize={{ base: "22px", md: "28px" }}
                fontWeight="800"
                color="#111"
                lineHeight="1.3"
                mb={4}
              >
                Low Risk. High Upside.
              </Text>
              <Text
                fontSize="16px"
                color="#555"
                lineHeight="1.8"
                maxW="440px"
                mx="auto"
              >
                If we don&apos;t generate traction in the first 30 days,
                I&apos;ll keep working with you personally at no extra cost
                until we do — no risk on your side.
              </Text>
            </Box>
          </MotionBox>
        </Container>
      </Box>

      {/* ────────────────────────────────────────────
          FINAL CTA
      ──────────────────────────────────────────── */}
      <Box as="section" py={{ base: 24, lg: 32 }} bg="white">
        <Container maxW="600px" px={{ base: 6, md: 8 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            spacing={8}
            textAlign="center"
          >
            <MotionBox variants={fadeInUp}>
              <Heading
                as="h2"
                fontSize={{ base: "32px", md: "44px" }}
                fontWeight="800"
                color="#111"
                lineHeight="1.12"
              >
                Ready to Turn Skool Into a Client Machine?
              </Heading>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <Text fontSize="17px" color="#555" lineHeight="1.7">
                Let&apos;s map out how this would work for your offer — and how
                you could start getting clients from Skool.
              </Text>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <VStack spacing={3}>
                <Button
                  as="a"
                  href={CAL_LINK}
                  h={14}
                  px={10}
                  bg="#111"
                  color="white"
                  fontSize="md"
                  fontWeight="bold"
                  rounded="xl"
                  _hover={{
                    bg: "#222",
                    transform: "translateY(-2px)",
                    boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
                  }}
                  transition="all 0.2s"
                  boxShadow="0 4px 12px rgba(0,0,0,0.08)"
                  rightIcon={<BsArrowRight />}
                >
                  Book a Call
                </Button>
                <Text fontSize="13px" color="#999">
                  Takes 2 minutes to book
                </Text>
                <Text fontSize="13px" color="#aaa" fontStyle="italic" mt={1}>
                  Limited spots — currently working with a small number of
                  clients
                </Text>
              </VStack>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* ────────────────────────────────────────────
          FOOTER
      ──────────────────────────────────────────── */}
      <Box
        as="footer"
        py={8}
        bg="white"
        borderTop="1px solid"
        borderColor="#eee"
      >
        <Container maxW="700px" px={{ base: 6, md: 8 }}>
          <Text fontSize="13px" color="#bbb" textAlign="center">
            © {new Date().getFullYear()} Konvo. All rights reserved.
          </Text>
        </Container>
      </Box>
    </Box>
  );
}
