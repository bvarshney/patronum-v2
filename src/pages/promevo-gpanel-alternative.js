import Comparison from '@/components/PageComponents/AlternativePage/Comparison';
import ProductFeatures from '@/components/PageComponents/PricePage/ProductFeature';
import PageLayout from '@/components/PageLayout';
import Link from 'next/link';

const rowData = [
    {
      col1: "Simple Pricing",
      col2: "Understand your commercial commitments clearly and transparently.",
      img1: true, 
      img2: false, 
      info2:"gPanel publishes Starter and Standard prices with a 35-user minimum. Enterprise is priced on request, and for business and government clients Starter is bundled with Google Workspace licenses."
    },
    {
      col1: "Free 30-Day Trial Available",
      col2: "Fully experience how you can better manage Google Workspace before committing",
      img1: true, 
      img2: false, 
      info2:"gPanel trials are requested by contacting Promevo or booking a demo. The pricing page doesn't publish trial length or user limits."
    },
    {
      col1: "Automated Billing",
      col2: "Automatically Renew subscription",
      img1: true, 
      img2: true, 
    },
    {
        col1: "Simple Install via Google Workspace Marketplace",
        col2: "All apps in the Google Workspace Marketplace are reviewed by Google before they are published. This helps to ensure that the apps are secure and reliable.",
        img1: true, 
        img2: true, 
      },
      {
        col1: "Integration with 3rd party SaaS applications",
        col2: "Manage 3rd party license provisioning and deprovisioning",
        img1: false, 
        img2: false, 
        info1:"Patronum is exclusively for Google Workspace, with extremely deep integration."
      },
      {
        col1: "Centralized User Management",
        col2: "Grants administrators granular access over their Google Workspace environment.",
        img1: true, 
        img2: true, 
      },
      {
        col1: "Real-time Google Workspace administration",
        col2: "Manage your Google Workspace user directly, in real-time. No need to wait for reindexing or database synchronization",
        img1: true, 
        img2: false, 
      },
      {
        col1: "Role Based Access",
        col2: "Create Google admin roles, to enable delegated administration via extensive permission customization.",
        img1: true, 
        img2: true, 
      },
      {
        col1: "People Directory",
        col2: "User-centric people finder, enables employees to locate and connect with colleagues effectively.",
        img1: true, 
        img2: false , 
      },
      {
        col1: "Mobile Contact Sync",
        col2: "Sync Google Directory Contact information with user mobile devices for native experience.",
        img1: true, 
        img2: true, 
      },
      {
        col1: "Google Drive Management",
        col2: "Manage your users' Google Drive and Shared Drives with full rights and text searching capabilities.",
        img1: true, 
        img2: true, 
      },
      {
        col1: "Bulk Operations",
        col2: "Perform user updates in bulk.",
        img1: true, 
        img2: true, 
        info2:"gPanel Starter is limited to 50 bulk operations."
      },
      {
        col1: "Group Management",
        col2: "Manage all your Google Groups",
        img1: true, 
        img2: true, 
      },
      {
        col1: "Dynamic Groups",
        col2: "Automatically manage Google Group membership based on custom criteria.",
        img1: true, 
        img2: true, 
      },
      {
        col1: "Automated Onboarding",
        col2: "Create policies to onboard new users or to perform actions on existing users on the account",
        img1: true, 
        img2: true, 
        info2:"Automated onboarding starts at gPanel Standard ($30 per user per year)."
      },
      {
        col1: "Automated Offboarding",
        col2: "Create policies to offboard leavers",
        img1: true, 
        img2: true, 
        info2:"Automated offboarding and decommissioning start at gPanel Standard ($30 per user per year)."
      },
      {
        col1: "Reporting",
        col2: "Comprehensive reports",
        img1: true, 
        img2: true, 
      },
      {
        col1: "Email Signature Management",
        col2: "Automatically deploy Gmail email signatures directly to users.",
        img1: true, 
        img2: true, 
      },
      {
        col1: "Email Signature Templates",
        col2: "Create email signature templates in order to make managing different email signature branding simple.",
        img1: true, 
        img2: true, 
      },
      {
        col1: "Email Archiving and Migration",
        col2: "Migrate and archive email for leavers",
        img1: true, 
        img2: false,
        info1:"Patronum Archive moves a leaver's email, in Mbox format, and Google Vault data to your organization's own Google Cloud Storage bucket. You can search it and restore a full mailbox or individual emails. Patronum Archive doesn't cover Drive or Chat."
      },
      {
        col1: "Google Drive Compliance",
        col2: "Unshare files from both internal and external users in order to keep data safe and secure.",
        img1: true, 
        img2: true, 
      },
      {
        col1: "Real-time 24x7 support via chat",
        col2: "Get support from an expert right when and where you need it.",
        img1: true, 
        img2: false, 
      },
  ];

export default function BetterCloud() {

    return (
        <>
            <PageLayout
                pageTitle1="Look no further,"
                pageTitle2="your alternative to Promevo is here!!"
                pagePara=""
                imgSrc="/about.svg"
                title={"Pricing for Patronum: A Google Workspace Manager"}
                description={"Patronum provides a better way to manage Google Workspace (G Suite). It fully automates all administrator and user tasks to ensure an efficient, effective, and secure process. For pricing information, please visit our website."}
                url={"promevo-gpanel-alternative"}
                img={""}
                date_published={"2023-04-24T12:00"}
                date_modified={"2026-12-14T12:00"}
                keywords={"Google Workspace"}
            >
                <Comparison
                    data={rowData}
                    product={"Promevo gPanel"}
                    productprice={"$15 / $30"}
                    productpriceInfo={"$15 for gPanel Starter and $30 for gPanel Standard, per user per year, as listed on Promevo's gPanel pricing page on December 10, 2026. gPanel Enterprise is priced on request. Starter and Standard require a minimum of 35 users."}
                    patronumPriceInfo={"$8 for Patronum and $16 for Patronum Plus, per user per year, billed annually. Patronum Archive is $2 per archived account per year."}
                    introExtra={"Patronum is built by Bespin Labs Ltd, which Google's Partner Finder lists as a Google Workspace Premier Co-sell & Services Partner."}
                >
                    <h3 className='lg:text-2xl text-[6vw] font-medium md:text-[5vw] mb-[2vw] lg:mb-[1.5vw]'>How Patronum policies work</h3>
                    <p className='content-p mb-[4vw] lg:mb-[1vw]'>
                        Patronum runs onboarding, offboarding and day-to-day administration through no-code policies. Each policy has a scope (all users, an organizational unit or a Google Group, with exclusions by Group), conditions such as Department, Job Title or Last Sign In (offboarding policies add End Date and Suspended), and actions across profile attributes, Groups, calendars, contacts, files, signatures, Gmail settings, licenses, admin roles, backup and Chat Spaces. A Preview button lists the users a policy will target before it runs.
                    </p>
                    <p className='content-p mb-[4vw] lg:mb-[1vw]'>
                        Workflow roles let you name an Executor who receives a leaver{"'"}s data, an Approval user who must approve the run, and a Notify user who is told when it starts. Policies run hourly by default, or on a daily, weekly or monthly schedule, and a policy that affects more than 80% of your users needs approval before it runs. On Patronum Plus, Drive policies apply the same approach to files, with actions such as unsharing, expiring access and applying labels.
                    </p>
                    <p className='content-p'>
                        For a detailed comparison of automation, reporting, licenses and pricing, read{" "}
                        <Link href="/gpanel-vs-patronum" className='text-primary underline'>gPanel vs Patronum for Google Workspace: Features and Pricing</Link>.
                    </p>
                </Comparison>
                <ProductFeatures/>
            </PageLayout>
        </>
    )
}